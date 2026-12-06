import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Difficulty, Song } from '../types'
import { DIFFICULTIES, DIFFICULTY_LABEL, GENRES } from '../types'
import { useAllSongs } from '../lib/songs'
import { useProfile } from '../lib/profile'
import { useLocalSetting } from '../lib/storage'
import { audio, pluck } from '../lib/audio'
import { fitSong, fmtSemis, keyAfter, midiToNote, noteToMidi, songRange, VOICES, voiceRange, type Fit } from '../lib/voice'
import { DifficultyBadge } from '../components/DifficultyBadge'

type FitFilter = 'all' | 'original' | 'transposed' | 'close'

// Auswahl für den eigenen Bereich: E2 … C6
const NOTE_OPTIONS = Array.from({ length: 85 - 40 }, (_, i) => midiToNote(40 + i))

function playNotes(midis: number[]) {
  const { ctx } = audio()
  midis.forEach((m, i) => pluck(m, ctx.currentTime + 0.05 + i * 0.6, 0.6, 1.4))
}

export function Sing() {
  const { all } = useAllSongs()
  const { profile, setProfile } = useProfile()
  const range = voiceRange(profile)
  const [filter, setFilter] = useLocalSetting<FitFilter>('sing.filter', 'all')
  const [genre, setGenre] = useLocalSetting<string>('sing.genre', '')
  const [level, setLevel] = useState<Difficulty | ''>('')
  const [custom, setCustom] = useState(!!(profile.voiceLow && profile.voiceHigh))

  const singable = useMemo(() => {
    // Hat man eine eigene Version (mit Text), ersetzt sie den Akkord-Chart
    const own = new Set(all.filter((s) => s.custom && s.group).map((s) => s.group))
    return all.filter((s) => s.type === 'chords' && songRange(s) && !(s.chordsOnly && own.has(s.group ?? s.id)))
  }, [all])

  const rows = useMemo(() => {
    const out: { song: Song; fit: Fit | null }[] = singable
      .filter((s) => (!genre || s.genre?.includes(genre as never)) && (!level || s.difficulty === level))
      .map((song) => ({ song, fit: fitSong(song, range) }))
      .filter(({ fit }) => {
        if (!fit || filter === 'all') return true
        if (filter === 'original') return fit.fits && fit.transpose === 0
        if (filter === 'transposed') return fit.fits
        return fit.overflow <= 2
      })
    out.sort(
      (a, b) =>
        (a.fit?.overflow ?? 0) - (b.fit?.overflow ?? 0) ||
        Math.abs(a.fit?.transpose ?? 0) - Math.abs(b.fit?.transpose ?? 0) ||
        a.song.title.localeCompare(b.song.title, 'de'),
    )
    return out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singable, genre, level, filter, range?.[0], range?.[1]])

  const usedGenres = GENRES.filter((g) => singable.some((s) => s.genre?.includes(g)))
  const counts = useMemo(() => {
    let original = 0
    let transposed = 0
    for (const s of singable) {
      const f = fitSong(s, range)
      if (f?.fits) {
        transposed++
        if (f.transpose === 0) original++
      }
    }
    return { original, transposed }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singable, range?.[0], range?.[1]])

  const chooseVoice = (id: (typeof VOICES)[number]['id']) => {
    setCustom(false)
    setProfile({ voice: id, voiceLow: undefined, voiceHigh: undefined })
  }

  return (
    <main className="page sing">
      <h1>Zum Singen</h1>
      <p className="muted">
        Wähle deine Stimmlage – FreeStrummer sucht für jeden Song die Tonart, in der die Melodie bequem in deiner Stimme liegt, und stellt sie
        beim Öffnen direkt ein. Bei Frauen- und Männerstimmen wird automatisch eine Oktave versetzt.
      </p>

      <section className="voice-picker" aria-label="Stimmlage">
        {VOICES.map((v) => {
          const on = !custom && profile.voice === v.id
          return (
            <div key={v.id} className={'voice-card' + (on ? ' active' : '')}>
              <button className="voice-main" onClick={() => chooseVoice(v.id)} aria-pressed={on}>
                <strong>{v.label}</strong>
                <span className="voice-range">{v.low} – {v.high}</span>
                <span className="muted">{v.hint}</span>
              </button>
              <button className="link small" onClick={() => playNotes([noteToMidi(v.low)!, noteToMidi(v.high)!])} title="Tiefsten und höchsten Ton anhören">
                ▶ anhören
              </button>
            </div>
          )
        })}
        <div className={'voice-card custom' + (custom ? ' active' : '')}>
          <button
            className="voice-main"
            onClick={() => {
              setCustom(true)
              const r = range ?? [noteToMidi('A2')!, noteToMidi('F4')!]
              setProfile({ voiceLow: midiToNote(r[0]), voiceHigh: midiToNote(r[1]) })
            }}
            aria-pressed={custom}
          >
            <strong>Eigener Bereich</strong>
            <span className="muted">Tiefster und höchster Ton, den du bequem singst</span>
          </button>
          {custom && (
            <div className="voice-custom">
              {(['voiceLow', 'voiceHigh'] as const).map((k) => (
                <label key={k}>
                  {k === 'voiceLow' ? 'von' : 'bis'}
                  <select value={profile[k] ?? ''} onChange={(e) => setProfile({ [k]: e.target.value })}>
                    {NOTE_OPTIONS.map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                  <button className="link small" onClick={() => profile[k] && playNotes([noteToMidi(profile[k]!)!])} aria-label="Ton anhören">▶</button>
                </label>
              ))}
            </div>
          )}
        </div>
      </section>

      {range && (
        <p className="muted voice-summary">
          Dein Bereich: <b>{midiToNote(range[0])} – {midiToNote(range[1])}</b> · {counts.original} Songs passen in der Originaltonart, {counts.transposed} mit
          Transponieren.
        </p>
      )}

      <div className="filter-row lib-filters">
        <div className="chips" aria-label="Passt">
          {(
            [
              ['all', 'Alle Songs zum Singen'],
              ['original', 'Passt ohne Transponieren'],
              ['transposed', 'Passt (auch transponiert)'],
              ['close', 'Passt fast'],
            ] as const
          ).map(([k, label]) => (
            <button key={k} className={'chip' + (filter === k ? ' active' : '')} onClick={() => setFilter(k)} disabled={!range && k !== 'all'}>
              {label}
            </button>
          ))}
        </div>
        <div className="chips" aria-label="Schwierigkeit">
          {DIFFICULTIES.map((d) => (
            <button key={d} className={'chip' + (level === d ? ' active' : '')} onClick={() => setLevel(level === d ? '' : d)}>
              <DifficultyBadge level={d} compact /> {DIFFICULTY_LABEL[d]}
            </button>
          ))}
        </div>
        <label className="sort">
          Genre
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="">Alle</option>
            {usedGenres.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </label>
      </div>

      {!range && <p className="empty">Wähle oben eine Stimmlage, dann siehst du zu jedem Song die passende Tonart.</p>}

      <ul className="song-list sing-list">
        {rows.map(({ song, fit }) => {
          const orig = songRange(song)!
          const to = fit ? `/song/${song.id}${fit.transpose ? `?ton=${fit.transpose}` : ''}` : `/song/${song.id}`
          return (
            <li key={song.id}>
              <Link to={to} className="song-row">
                <span className="song-main">
                  <span className="song-title">{song.title}</span>
                  <span className="song-artist">
                    {song.artist}
                    {song.version && <> · <em>{song.version}</em></>}
                  </span>
                  <span className="rec-reasons">
                    {song.genre?.join(' · ')}
                    {song.genre?.length ? ' · ' : ''}Melodie {midiToNote(orig[0])}–{midiToNote(orig[1])} in {keyAfter(song, 0) || '?'}
                    {song.chordsOnly && ' · ohne Text'}
                  </span>
                </span>
                <span className="song-meta">
                  {fit && (
                    <span className={'fit-badge ' + (fit.fits ? (fit.transpose ? 'ok' : 'perfect') : fit.overflow <= 2 ? 'close' : 'no')}>
                      {fit.fits && fit.transpose === 0
                        ? 'Passt im Original'
                        : `${fit.fits ? '' : '≈ '}${keyAfter(song, fit.transpose) || ''} (${fmtSemis(fit.transpose)})`}
                      {!fit.fits && <small> · {fit.overflow} {fit.overflow === 1 ? 'Halbton' : 'Halbtöne'} zu viel</small>}
                    </span>
                  )}
                  <DifficultyBadge level={song.difficulty} compact />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
      {range && !rows.length && <p className="empty">Kein Song für diesen Filter. Probier „Passt fast“ oder ein anderes Genre.</p>}

      <p className="muted small-print">
        Stimmbereiche sind Richtwerte für bequemes Singen. Tipp: Lieber einen Halbton zu tief als zu hoch. Wird ein Song durchs Transponieren
        unbequem zu greifen, hilft der Kapo-Vorschlag auf der Songseite.
      </p>
    </main>
  )
}
