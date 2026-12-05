import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { artistName, artistPath, groupOf, groupSongs, songsByArtist, useAllSongs, versionsOf } from '../lib/songs'
import { SongGroupRow } from '../components/SongGroupRow'
import { PasteImport } from '../components/PasteImport'
import { SourceBadge } from '../components/Legal'
import { useLists } from '../lib/lists'
import { useAutoScroll } from '../lib/useAutoScroll'
import { useLocalSetting } from '../lib/storage'
import { useProfile, useStats } from '../lib/profile'
import { chordsInSheet, chordsInTab } from '../lib/parse'
import { fitSong, fmtSemis, keyAfter, midiToNote, voiceRange } from '../lib/voice'
import { bestCapo, shapeFor, simplifyChord, transposeKey } from '../lib/chords'
import { strum } from '../lib/audio'
import { useTabPlayer } from '../lib/useTabPlayer'
import { songChords } from '../lib/recommend'
import { SongContent } from '../components/SongContent'
import { ChordDiagram } from '../components/ChordDiagram'
import { songTips } from '../lib/tips'
import { DifficultyBadge } from '../components/DifficultyBadge'
import { Metronome } from '../components/Metronome'
import { ListMenu } from '../components/ListMenu'
import { DIFFICULTY_LABEL, TYPE_LABEL } from '../types'

const SPEEDS = [0.5, 0.75, 0.9, 1, 1.25]

export function SongPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { all, custom } = useAllSongs()
  const song = all.find((s) => s.id === id)
  const [params] = useSearchParams()
  const listId = params.get('liste')
  const { lists } = useLists()
  const activeList = listId ? lists.find((l) => l.id === listId) : undefined
  const listIds = activeList ? activeList.songIds.filter((sid) => all.some((s) => s.id === sid)) : []
  const listPos = song ? listIds.indexOf(song.id) : -1
  const listQuery = activeList ? `?liste=${activeList.id}` : ''

  const { profile, setProfile, addChords } = useProfile()
  const { stats, recordView, setStatus } = useStats()

  const [speed, setSpeed] = useLocalSetting('scrollSpeed', 3)
  const [fontSize, setFontSize] = useLocalSetting('fontSize', 17)
  const [showChords, setShowChords] = useLocalSetting('showDiagrams', true)
  const [simplify, setSimplify] = useLocalSetting('simplify', false)
  const [transpose, setTranspose] = useState(0)
  const baseCapo = song?.capo ?? 0
  const [capo, setCapo] = useState(baseCapo)
  const [viewMenu, setViewMenu] = useState(false)
  const [help, setHelp] = useState(false)
  const [pasteOpen, setPasteOpen] = useState(false)
  const [chordPop, setChordPop] = useState<{ name: string; x: number; y: number } | null>(null)
  const { playing, setPlaying, toggle } = useAutoScroll(speed)

  // Tab-Player
  const [pSpeed, setPSpeed] = useLocalSetting('playerSpeed', 1)
  const [loop, setLoop] = useState(false)
  const [countIn, setCountIn] = useLocalSetting('playerCountIn', true)
  const [clickOn, setClickOn] = useLocalSetting('playerClick', false)
  const player = useTabPlayer(song?.type === 'tab' ? song.source : null, song?.timeSignature, {
    bpm: song?.tempo ?? 90,
    speed: pSpeed,
    loop,
    countIn,
    metronome: clickOn,
  })

  const viewRef = useRef<HTMLDivElement>(null)

  /** Tonart ändern und – wenn möglich – den Kapo mitschieben, damit die Griffe gleich bleiben */
  const applyTranspose = (t: number) => {
    setTranspose(t)
    if (song?.type !== 'chords') return
    const c = (song.capo ?? 0) + t
    setCapo(c >= 0 && c <= 9 ? c : song.capo ?? 0)
  }

  useEffect(() => {
    const ton = Number(params.get('ton'))
    setCapo(song?.capo ?? 0)
    if (Number.isInteger(ton) && ton && Math.abs(ton) <= 11) applyTranspose(ton)
    else setTranspose(0)
    setPlaying(false)
    setLoop(false)
    setPasteOpen(false)
    window.scrollTo({ top: 0 })
    if (id && song) recordView(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  useEffect(() => {
    if (song) document.title = `${song.title} – Freestrummer`
    return () => {
      document.title = 'Freestrummer'
    }
  }, [song])

  // Auto-Scroll pausieren, solange der Player läuft (der Player scrollt selbst mit)
  useEffect(() => {
    if (player.playing) setPlaying(false)
  }, [player.playing, setPlaying])

  // Mitscrollen beim Abspielen
  useEffect(() => {
    if (!player.playing || player.system < 0) return
    const el = document.querySelector(`[data-system="${player.system}"]`)
    if (!el) return
    const r = el.getBoundingClientRect()
    if (r.top < 140 || r.bottom > window.innerHeight - 40) el.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [player.system, player.playing])

  useEffect(() => {
    if (!chordPop) return
    const close = (e: Event) => {
      const t = e.target as HTMLElement
      if (e.type === 'mousedown' && (t.closest?.('.chord-pop') || t.closest?.('button.chord'))) return
      setChordPop(null)
    }
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setChordPop(null)
    document.addEventListener('mousedown', close)
    window.addEventListener('scroll', close, { passive: true })
    window.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('mousedown', close)
      window.removeEventListener('scroll', close)
      window.removeEventListener('keydown', key)
    }
  }, [chordPop])

  useEffect(() => {
    if (!viewMenu) return
    const close = (e: MouseEvent) => {
      if (!viewRef.current?.contains(e.target as Node)) setViewMenu(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [viewMenu])

  // Tastenkürzel
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('input, textarea, select, [contenteditable="true"]') || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault()
        if (el instanceof HTMLButtonElement) el.blur()
        toggle()
      } else if (e.key === '+' || e.key === '=') setSpeed((s) => Math.min(10, s + 1))
      else if (e.key === '-' || e.key === '_') setSpeed((s) => Math.max(1, s - 1))
      else if (e.key === 'Escape') {
        setPlaying(false)
        setHelp(false)
        setViewMenu(false)
      } else if (e.key === ']') setTranspose((t) => t + 1)
      else if (e.key === '[') setTranspose((t) => t - 1)
      else if (e.key === 's' || e.key === 'S') setSimplify((v) => !v)
      else if (e.key === 'p' || e.key === 'P') {
        if (player.parsed) (player.playing ? player.pause() : player.play())
      } else if (e.key === '?') setHelp((h) => !h)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle, setSpeed, setPlaying, setSimplify, player])

  const offset = transpose - capo + baseCapo
  const myRange = voiceRange(profile)
  const voiceFit = song && song.type === 'chords' ? fitSong(song, myRange) : null
  const mapChord = simplify ? simplifyChord : undefined

  const chords = useMemo(() => {
    if (!song) return []
    return song.type === 'chords' ? chordsInSheet(song.source, offset, mapChord) : chordsInTab(song.source)
  }, [song, offset, mapChord])

  const capoHint = useMemo(() => {
    if (!song || song.type !== 'chords') return null
    const sounding = chordsInSheet(song.source, transpose + baseCapo)
    const best = bestCapo(sounding)
    return best.capo !== capo ? best : null
  }, [song, transpose, baseCapo, capo])

  if (!song) {
    return (
      <main className="page">
        <h1>Song nicht gefunden</h1>
        <p><Link to="/">Zurück zur Übersicht</Link></p>
      </main>
    )
  }

  const onDelete = () => {
    if (confirm(`„${song.title}“ wirklich aus deinen Tabs löschen?`)) {
      custom.remove(song.id)
      navigate('/')
    }
  }

  const status = stats.status[song.id]
  const markStatus = (s: 'learning' | 'mastered') => {
    if (status === s) return setStatus(song.id, null)
    setStatus(song.id, s)
    if (s === 'mastered') addChords(songChords(song))
  }

  const playChord = (c: string, el?: HTMLElement) => {
    const shape = shapeFor(c)
    if (shape) strum(shape.frets)
    if (el) {
      const r = el.getBoundingClientRect()
      setChordPop({ name: c, x: Math.min(Math.max(r.left + r.width / 2, 70), window.innerWidth - 70), y: r.bottom + 6 })
    }
  }

  const versions = versionsOf(all, song)
  const ownVersion = song.custom ? undefined : versions.find((v) => v.custom)
  const moreByArtist = groupSongs(songsByArtist(all, artistName(song.artist)).filter((s) => groupOf(s) !== groupOf(song)))
  // Ähnlich: gleiches Haupt-Genre, anderer Interpret, Level möglichst nah
  const similar = groupSongs(
    all.filter((s) => groupOf(s) !== groupOf(song) && artistName(s.artist) !== artistName(song.artist) && !!song.genre?.[0] && s.genre?.[0] === song.genre[0]),
  )
    .sort((a, b) => {
      const lv = (g: (typeof a)) => Math.abs(['beginner', 'intermediate', 'advanced'].indexOf(g.versions[0].difficulty) - ['beginner', 'intermediate', 'advanced'].indexOf(song.difficulty))
      return lv(a) - lv(b) || (a.title < b.title ? -1 : 1)
    })
    .slice(0, 4)
  const tips = songTips(song, chords, { capoHint: capoHint && capoHint.easy > 0 ? capoHint : null, known: profile.onboarded ? profile.knownChords : [] })
  // Tonarten −6 … +6 plus die aktuelle, falls weiter weg
  const keyOptions = [...new Set([...Array.from({ length: 13 }, (_, i) => i - 6), transpose])].sort((a, b) => a - b)
  const soundingKey = song.key ? (song.type === 'chords' ? transposeKey(song.key, transpose + baseCapo) : song.key) : ''
  const shapeKey = song.key && capo ? transposeKey(song.key, offset) : ''

  return (
    <main className="page song-page" style={{ ['--song-font' as string]: `${fontSize}px` }}>
      <div className="toolbar" role="toolbar" aria-label="Song-Steuerung">
        <Link to="/" className="btn icon" aria-label="Zurück zur Übersicht" title="Zurück">←</Link>

        <div className="tb-group">
          <button
            className={'btn play' + (playing ? ' active' : '')}
            onClick={(e) => { e.currentTarget.blur(); toggle() }}
            aria-pressed={playing}
            title="Auto-Scroll (Leertaste)"
          >
            {playing ? '❚❚ Scroll' : '▶ Scroll'}
          </button>
          <label className="speed" title="Scroll-Tempo (+/−)">
            <span className="sr-only">Scroll-Tempo</span>
            <input type="range" min={1} max={10} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
            <span className="speed-val">{speed}</span>
          </label>
        </div>

        {song.type === 'chords' && (
          <div className="tb-group">
            <span className="tb-label">Ton</span>
            <button className="btn icon" onClick={() => setTranspose((t) => t - 1)} aria-label="Halbton tiefer" title="Halbton tiefer ([)">−</button>
            {song.key ? (
              <label className="key-select" title="Tonart wählen (transponieren)">
                <select value={transpose} onChange={(e) => setTranspose(Number(e.target.value))} aria-label="Tonart">
                  {keyOptions.map((t) => (
                    <option key={t} value={t}>
                      {transposeKey(song.key!, t + baseCapo)}{t === 0 ? ' (Original)' : ` (${t > 0 ? '+' : ''}${t})`}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <button className="btn transpose-val" onClick={() => setTranspose(0)} title="Transponieren zurücksetzen">
                {transpose > 0 ? `+${transpose}` : transpose}
              </button>
            )}
            <button className="btn icon" onClick={() => setTranspose((t) => t + 1)} aria-label="Halbton höher" title="Halbton höher (])">+</button>
            <label className="capo-select" title="Kapodaster">
              <select value={capo} onChange={(e) => setCapo(Number(e.target.value))} aria-label="Kapodaster-Bund">
                {Array.from({ length: 10 }, (_, i) => (
                  <option key={i} value={i}>{i === 0 ? 'Kapo aus' : `Kapo ${i}`}</option>
                ))}
              </select>
            </label>
          </div>
        )}

        <Metronome defaultBpm={song.tempo} timeSignature={song.timeSignature} />

        <div className="tb-group view-menu" ref={viewRef}>
          <button className={'btn' + (viewMenu ? ' active' : '')} onClick={() => setViewMenu((v) => !v)} aria-expanded={viewMenu}>
            Ansicht ▾
          </button>
          {viewMenu && (
            <div className="popover view-popover" role="menu">
              <div className="pop-row">
                <span>Schriftgröße</span>
                <span className="tb-group">
                  <button className="btn icon" onClick={() => setFontSize((f) => Math.max(12, f - 1))} aria-label="Schrift kleiner">A−</button>
                  <span className="speed-val">{fontSize}</span>
                  <button className="btn icon" onClick={() => setFontSize((f) => Math.min(30, f + 1))} aria-label="Schrift größer">A+</button>
                </span>
              </div>
              <label className="check-row"><input type="checkbox" checked={showChords} onChange={() => setShowChords((v) => !v)} /> Griffbilder zeigen</label>
              {song.type === 'chords' && (
                <label className="check-row"><input type="checkbox" checked={simplify} onChange={() => setSimplify((v) => !v)} /> Akkorde vereinfachen (S)</label>
              )}
              <label className="check-row"><input type="checkbox" checked={profile.leftHanded} onChange={() => setProfile({ leftHanded: !profile.leftHanded })} /> Linkshänder-Griffbilder</label>
              <button className="btn" onClick={() => { setViewMenu(false); setTimeout(() => window.print(), 50) }}>🖨 Drucken / PDF</button>
              <button className="link" onClick={() => { setViewMenu(false); setHelp(true) }}>Tastenkürzel (?)</button>
            </div>
          )}
        </div>

        <ListMenu songId={song.id} />

        {song.custom && (
          <div className="tb-group tb-end">
            <Link to={`/bearbeiten/${song.id}`} className="btn">Bearbeiten</Link>
            <button className="btn danger" onClick={onDelete}>Löschen</button>
          </div>
        )}
      </div>

      {song.type === 'tab' && player.parsed && player.parsed.events.length > 0 && (
        <div className="player-bar" role="group" aria-label="Tab-Player">
          <button className={'btn play' + (player.playing ? ' active' : '')} onClick={player.playing ? player.pause : player.play} title="Abspielen / Pause (P)">
            {player.playing ? '❚❚ Pause' : '▶ Abspielen'}
          </button>
          <button className="btn icon" onClick={player.stop} aria-label="Stopp und zum Anfang" title="Stopp">■</button>
          <label className="tb-group" title="Abspieltempo">
            <span className="tb-label">Tempo</span>
            <select value={pSpeed} onChange={(e) => setPSpeed(Number(e.target.value))}>
              {SPEEDS.map((s) => (
                <option key={s} value={s}>{Math.round(s * 100)} % · {Math.round((song.tempo ?? 90) * s)} BPM</option>
              ))}
            </select>
          </label>
          <button className={'btn' + (loop ? ' active' : '')} onClick={() => setLoop((l) => !l)} aria-pressed={loop} title="Aktuelle Zeile wiederholen">
            ⟲ Zeile wiederholen
          </button>
          <button className={'btn' + (countIn ? ' active' : '')} onClick={() => setCountIn((c) => !c)} aria-pressed={countIn}>Einzählen</button>
          <button className={'btn' + (clickOn ? ' active' : '')} onClick={() => setClickOn((c) => !c)} aria-pressed={clickOn}>Klick</button>
          <span className="muted player-hint">Tipp: Auf eine Tab-Zeile klicken, um dort zu starten.</span>
          {player.countdown > 0 && <span className="countdown" aria-live="polite">{player.countdown}</span>}
        </div>
      )}

      {player.playing && (
        <div className="player-fab" role="group" aria-label="Wiedergabe">
          <button className="btn play active" onClick={player.pause}>❚❚ Pause</button>
          <span>Zeile {player.system + 1}/{player.parsed?.systems.length}</span>
          <button className={'btn' + (loop ? ' active' : '')} onClick={() => setLoop((l) => !l)} aria-pressed={loop} title="Zeile wiederholen">⟲</button>
          <button className="btn icon" onClick={player.stop} aria-label="Stopp">■</button>
        </div>
      )}

      {activeList && listPos >= 0 && (
        <nav className="list-nav" aria-label="Liste">
          {listPos > 0 ? <Link className="btn" to={`/song/${listIds[listPos - 1]}${listQuery}`}>← Vorheriger</Link> : <span />}
          <Link to={`/listen/${activeList.id}`} className="list-nav-name">{activeList.name} · {listPos + 1}/{listIds.length}</Link>
          {listPos < listIds.length - 1 ? <Link className="btn" to={`/song/${listIds[listPos + 1]}${listQuery}`}>Nächster →</Link> : <span />}
        </nav>
      )}

      <header className="song-header">
        <h1>{song.title}</h1>
        <p className="song-artist">
          <Link to={artistPath(song.artist)} className="artist-link" title={`Alle Songs von ${artistName(song.artist)}`}>{song.artist}</Link>
        </p>
        <div className="song-facts">
          <DifficultyBadge level={song.difficulty} />
          {song.type === 'tab' && <span className="tag tag-tab">{TYPE_LABEL.tab}</span>}
          <SourceBadge song={song} />
          {song.key && (
            <span className="fact">
              Tonart <b>{soundingKey}</b>
              {shapeKey && <> · Griffe in <b>{shapeKey}</b></>}
            </span>
          )}
          {capo > 0 && <span className="fact">Kapo <b>{capo}. Bund</b></span>}
          {song.tuning && <span className="fact">Stimmung <b>{song.tuning}</b></span>}
          {song.genre?.map((g) => (
            <Link key={g} to={`/?genre=${encodeURIComponent(g)}`} className="tag tag-genre">{g}</Link>
          ))}
        </div>

        {ownVersion ? (
          <p className="own-version-note">
            ✓ Du hast eine eigene Version mit Text: <Link to={`/song/${ownVersion.id}`}>„{ownVersion.version ?? ownVersion.title}“ öffnen →</Link>
          </p>
        ) : (
          !song.custom && song.type === 'chords' && (
            <div className="chart-note">
              {song.chordsOnly ? 'Nur Akkorde, ohne Liedtext. ' : ''}
              <button className="btn small" onClick={() => setPasteOpen((v) => !v)} aria-expanded={pasteOpen}>
                📋 {song.chordsOnly ? 'Akkordblatt mit Text einfügen' : 'Eigene Version einfügen'}
              </button>
            </div>
          )
        )}
        {pasteOpen && !ownVersion && (
          <section className="paste-panel" aria-label="Akkordblatt einfügen">
            <p>
              Kopiere das Akkordblatt mit Text (z. B. von einer Tab-Seite oder aus deinem Songbuch) und füge es hier ein. Abschnitte, Kapo und
              Tonart werden erkannt; ab dann öffnet sich deine Version.
            </p>
            <PasteImport base={song} onCancel={() => setPasteOpen(false)} autoFocus />
          </section>
        )}

        {voiceFit && (
          <div className={'voice-hint' + (voiceFit.fits ? '' : ' warn')}>
            <span>
              🎤 {voiceFit.transpose === transpose
                ? <>Passt zu deiner Stimme{voiceFit.fits ? '' : ' (so gut es geht)'}{voiceFit.octave < 0 ? ' – eine Oktave tiefer singen' : voiceFit.octave > 0 ? ' – eine Oktave höher singen' : ''}.</>
                : <>Für deine Stimme{voiceFit.fits ? '' : ' am besten'}: Tonart <b>{keyAfter(song, voiceFit.transpose) || fmtSemis(voiceFit.transpose)}</b> ({fmtSemis(voiceFit.transpose)})
                  {baseCapo + voiceFit.transpose >= 0 && baseCapo + voiceFit.transpose <= 9 && (
                    <> – {baseCapo + voiceFit.transpose ? `Kapo ${baseCapo + voiceFit.transpose}` : 'ohne Kapo'}, gleiche Griffe</>
                  )}</>}
              {' '}<span className="muted">Melodie {midiToNote(voiceFit.low)}–{midiToNote(voiceFit.high)}</span>
            </span>
            {voiceFit.transpose !== transpose && (
              <button className="btn small" onClick={() => applyTranspose(voiceFit.transpose)}>Übernehmen</button>
            )}
          </div>
        )}

        {(versions.length > 1 || song.notes || capoHint) && (
          <a href="#song-extras" className="extras-link" onClick={(e) => { e.preventDefault(); document.getElementById('song-extras')?.scrollIntoView({ behavior: 'smooth' }) }}>
            {versions.length > 1 ? `${versions.length} Versionen · ` : ''}Hinweise & Lernstatus ↓
          </a>
        )}
      </header>

      {showChords && chords.length > 0 && (
        <section className="diagrams" aria-label="Griffbilder">
          {chords.map((c) => (
            <ChordDiagram key={c} name={c} lefty={profile.leftHanded} />
          ))}
          <span className="diagram-hint muted">Griffbild antippen zum Anhören{simplify && ' · vereinfacht'}</span>
        </section>
      )}

      <article className="song-body">
        <SongContent song={song} transpose={offset} mapChord={mapChord} player={player} onChordClick={playChord} />
        {chordPop && (
          <div className="chord-pop popover" style={{ left: chordPop.x, top: Math.min(chordPop.y, window.innerHeight - 190) }} role="dialog" aria-label={`Griffbild ${chordPop.name}`}>
            <ChordDiagram name={chordPop.name} lefty={profile.leftHanded} />
            {!shapeFor(chordPop.name) && <p className="muted small">Kein Griffbild vorhanden</p>}
            {simplifyChord(chordPop.name) !== chordPop.name && (
              <p className="muted small">Einfacher: <b>{simplifyChord(chordPop.name)}</b></p>
            )}
          </div>
        )}
      </article>

      <section className="song-extras" id="song-extras" aria-label="Zum Song">
        <h2>Zum Song</h2>
        {(song.timeSignature || song.tempo || song.album) && (
          <p className="song-info muted">
            {[
              song.timeSignature && `Takt ${song.timeSignature}`,
              song.tempo && `Tempo ${song.tempo} BPM`,
            ].filter(Boolean).join(' · ')}
            {song.album && (
              <>
                {(song.timeSignature || song.tempo) && ' · '}
                Album <Link to={`/?album=${encodeURIComponent(song.album)}`}>{song.album}</Link>
                {song.year && !song.album.includes(String(song.year)) ? ` (${song.year})` : ''}
              </>
            )}
          </p>
        )}

        {tips.length > 0 && (
          <details className="song-tips" open={song.difficulty === 'beginner' || profile.level === 'beginner'}>
            <summary>🌱 Tipps für diesen Song</summary>
            <ul>{tips.map((t) => <li key={t.text}><span aria-hidden>{t.icon}</span> {t.text}</li>)}</ul>
            <Link to="/tipps" className="link">Alle Einsteiger-Tipps →</Link>
          </details>
        )}
        <div className="status-row">
          <button className={'btn status-btn' + (status === 'learning' ? ' active learning' : '')} onClick={() => markStatus('learning')} aria-pressed={status === 'learning'}>
            ✎ Übe ich
          </button>
          <button className={'btn status-btn' + (status === 'mastered' ? ' active mastered' : '')} onClick={() => markStatus('mastered')} aria-pressed={status === 'mastered'}>
            ✓ Kann ich
          </button>
          {stats.views[song.id] && <span className="muted">{stats.views[song.id].count}× geöffnet</span>}
        </div>

        {versions.length > 1 && (
          <div className="versions" aria-label="Versionen">
            <span className="tb-label">{versions.length} Versionen:</span>
            {versions.map((v) => (
              <Link
                key={v.id}
                to={`/song/${v.id}${listQuery}`}
                className={'version-pill' + (v.id === song.id ? ' current' : '')}
                aria-current={v.id === song.id ? 'page' : undefined}
              >
                <DifficultyBadge level={v.difficulty} compact />
                <span>{DIFFICULTY_LABEL[v.difficulty]}</span>
                <span className="muted">· {v.version ?? TYPE_LABEL[v.type]}</span>
              </Link>
            ))}
          </div>
        )}
        {song.notes && <p className="song-notes">{song.notes}</p>}
        {capoHint && capoHint.easy > 0 && (
          <p className="capo-hint">
            💡 {capoHint.capo === 0 ? 'Ohne Kapo' : `Mit Kapo im ${capoHint.capo}. Bund`} sind {Math.round(capoHint.easy * 100)} % der Griffe offene Akkorde.{' '}
            <button className="link" onClick={() => setCapo(capoHint.capo)}>Übernehmen</button>
          </p>
        )}
      </section>

      {(moreByArtist.length > 0 || similar.length > 0) && (
        <section className="more-songs">
          {moreByArtist.length > 0 && (
            <>
              <h2>
                Mehr von <Link to={artistPath(song.artist)}>{artistName(song.artist)}</Link>
              </h2>
              <ul className="song-list group-list">
                {moreByArtist.slice(0, 5).map((g) => <SongGroupRow key={g.key} group={g} hideArtist status={(id) => stats.status[id]} />)}
              </ul>
              {moreByArtist.length > 5 && <Link to={artistPath(song.artist)} className="link more">Alle {moreByArtist.length + 1} Songs →</Link>}
            </>
          )}
          {similar.length > 0 && (
            <>
              <h2>Ähnliche Songs</h2>
              <ul className="song-list group-list">
                {similar.map((g) => <SongGroupRow key={g.key} group={g} status={(id) => stats.status[id]} />)}
              </ul>
            </>
          )}
        </section>
      )}

      <footer className="song-end">
        {activeList && listPos >= 0 && listPos < listIds.length - 1 ? (
          <p>
            Ende · Weiter in „{activeList.name}“:{' '}
            <Link to={`/song/${listIds[listPos + 1]}${listQuery}`}>{all.find((s) => s.id === listIds[listPos + 1])?.title} →</Link>
          </p>
        ) : (
          <p>
            Ende · {status !== 'mastered' && <><button className="link" onClick={() => markStatus('mastered')}>Als „Kann ich“ markieren</button> · </>}
            <Link to="/fuer-dich">Was als Nächstes?</Link>
          </p>
        )}
      </footer>

      {help && (
        <div className="modal-backdrop" onClick={() => setHelp(false)}>
          <div className="modal" role="dialog" aria-label="Tastenkürzel" onClick={(e) => e.stopPropagation()}>
            <h2>Tastenkürzel</h2>
            <dl className="keys">
              <dt><kbd>Leertaste</kbd></dt><dd>Auto-Scroll starten / anhalten</dd>
              <dt><kbd>+</kbd> <kbd>−</kbd></dt><dd>Scroll-Tempo</dd>
              <dt><kbd>M</kbd></dt><dd>Metronom an / aus</dd>
              {song.type === 'tab' && <><dt><kbd>P</kbd></dt><dd>Tab abspielen / Pause</dd></>}
              {song.type === 'chords' && <><dt><kbd>[</kbd> <kbd>]</kbd></dt><dd>Transponieren</dd><dt><kbd>S</kbd></dt><dd>Akkorde vereinfachen</dd></>}
              <dt><kbd>Esc</kbd></dt><dd>Stopp / Schließen</dd>
              <dt><kbd>?</kbd></dt><dd>Diese Hilfe</dd>
            </dl>
            <button className="btn primary" onClick={() => setHelp(false)}>Schließen</button>
          </div>
        </div>
      )}
    </main>
  )
}
