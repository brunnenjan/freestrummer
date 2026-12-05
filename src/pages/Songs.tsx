import { useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Difficulty, Song, SongType } from '../types'
import { DIFFICULTIES, DIFFICULTY_LABEL, GENRES, TYPE_LABEL } from '../types'
import { DifficultyBadge } from '../components/DifficultyBadge'
import { SongGroupRow } from '../components/SongGroupRow'
import { artistName, groupSongs, matches, norm, useAllSongs } from '../lib/songs'
import { missingChords, recommend, songChords } from '../lib/recommend'
import { canonical, isChord } from '../lib/chords'
import { useProfile, useStats } from '../lib/profile'
import { useLists } from '../lib/lists'
import { fitSong, voiceRange } from '../lib/voice'
import { exportSongs, parseImportFile } from '../lib/storage'
import { PrivateNotice } from '../components/Legal'

type SortKey = 'level' | 'title' | 'artist'
const PAGE = 30

/**
 * Startseite = Song-Liste. Oben nur Suche, Genre und Level; alles Weitere unter „Mehr Filter“.
 * Alle Filter stehen in der URL, damit Links wie /?genre=Pop funktionieren.
 */
export function Songs() {
  const { all, custom } = useAllSongs()
  const { profile } = useProfile()
  const { stats } = useStats()
  const [params, setParams] = useSearchParams()
  const get = (k: string) => params.get(k) ?? ''
  const q = get('q')
  const genre = get('genre')
  const level = get('level') as Difficulty | ''
  const type = get('art') as SongType | ''
  const artist = get('interpret')
  const album = get('album')
  const voiceOnly = get('stimme') === '1'
  const sort = (get('sort') || 'level') as SortKey
  const chordFilter = get('akkorde').split(',').map((c) => c.trim()).filter(Boolean).map(canonical)
  const chordMode = get('modus') === 'nur' ? 'nur' : 'alle'
  const advancedActive = !!(type || artist || album || voiceOnly || chordFilter.length)
  const [showMore, setShowMore] = useState(advancedActive)
  const [limit, setLimit] = useState(PAGE)
  const [chordInput, setChordInput] = useState('')
  const myRange = voiceRange(profile)

  const set = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) (v ? next.set(k, v) : next.delete(k))
    setParams(next, { replace: true })
    setLimit(PAGE)
  }
  const reset = () => {
    setParams(new URLSearchParams(), { replace: true })
    setLimit(PAGE)
  }

  const genreCounts = useMemo(() => {
    const m = new Map<string, number>()
    for (const g of groupSongs(all)) for (const x of new Set(g.versions.flatMap((v) => v.genre ?? []))) m.set(x, (m.get(x) ?? 0) + 1)
    return m
  }, [all])
  const artists = useMemo(() => [...new Set(all.map((s) => artistName(s.artist)))].sort((a, b) => a.localeCompare(b, 'de')), [all])
  const albums = useMemo(() => [...new Set(all.map((s) => s.album).filter(Boolean) as string[])].sort((a, b) => a.localeCompare(b, 'de')), [all])
  const allChords = useMemo(() => [...new Set(all.flatMap(songChords))].sort(), [all])

  const groups = useMemo(() => {
    const wanted = new Set(chordFilter)
    const chordOk = (s: Song) => {
      if (!wanted.size) return true
      const cs = songChords(s)
      return chordMode === 'nur' ? cs.length > 0 && missingChords(s, wanted).length === 0 : chordFilter.every((c) => cs.includes(c))
    }
    const songs = all.filter(
      (s) =>
        (!q || matches(`${s.title} ${s.artist} ${s.album ?? ''} ${(s.genre ?? []).join(' ')} ${s.key ?? ''} ${s.version ?? ''}`, q)) &&
        (!genre || (s.genre ?? []).includes(genre as never)) &&
        (!level || s.difficulty === level) &&
        (!type || s.type === type) &&
        (!artist || matches(s.artist, artist)) &&
        (!album || matches(s.album ?? '', album)) &&
        (!voiceOnly || !!fitSong(s, myRange)?.fits) &&
        chordOk(s),
    )
    const gs = groupSongs(songs)
    const lv = (g: (typeof gs)[number]) => DIFFICULTIES.indexOf(g.versions[0].difficulty)
    gs.sort((a, b) =>
      sort === 'artist'
        ? norm(artistName(a.artist)).localeCompare(norm(artistName(b.artist)), 'de') || a.title.localeCompare(b.title, 'de')
        : sort === 'level'
          ? lv(a) - lv(b) || a.title.localeCompare(b.title, 'de')
          : a.title.localeCompare(b.title, 'de'),
    )
    return gs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, q, genre, level, type, artist, album, voiceOnly, sort, get('akkorde'), chordMode, myRange?.[0], myRange?.[1]])

  const anyFilter = !!(q || genre || level || advancedActive)
  const setChords = (list: string[], mode: string = chordMode) => set({ akkorde: [...new Set(list)].join(','), modus: list.length && mode === 'nur' ? 'nur' : '' })
  const addChord = (raw: string) => {
    const c = raw.trim()
    if (c && isChord(c)) setChords([...chordFilter, canonical(c)])
    setChordInput('')
  }

  return (
    <main className="page songs-page">
      {!anyFilter && (
        <section className="hero">
          <h1>Akkorde & Tabs zum Mitspielen</h1>
          <p>Songs nach Schwierigkeit, mit Griffbildern, Transponieren und Auto-Scroll. Kostenlos und ohne Anmeldung.</p>
        </section>
      )}

      <div className="finder" role="search">
        <input
          type="search"
          className="search big"
          value={q}
          onChange={(e) => set({ q: e.target.value })}
          placeholder="Song, Interpret oder Album suchen …"
          aria-label="Song, Interpret oder Album suchen"
        />

        <div className="chips scroll-row" aria-label="Genre">
          <button className={'chip' + (!genre ? ' active' : '')} onClick={() => set({ genre: '' })}>Alle Genres</button>
          {GENRES.filter((g) => genreCounts.has(g)).map((g) => (
            <button key={g} className={'chip' + (genre === g ? ' active' : '')} onClick={() => set({ genre: genre === g ? '' : g })} aria-pressed={genre === g}>
              {g}
            </button>
          ))}
        </div>

        <div className="finder-row">
          <div className="chips level-chips" aria-label="Schwierigkeit">
            {DIFFICULTIES.map((d) => (
              <button key={d} className={'chip' + (level === d ? ' active' : '')} onClick={() => set({ level: level === d ? '' : d })} aria-pressed={level === d}>
                <DifficultyBadge level={d} compact /> {DIFFICULTY_LABEL[d]}
              </button>
            ))}
          </div>
          <button className={'btn ghost more-filters' + (showMore ? ' active' : '')} onClick={() => setShowMore((v) => !v)} aria-expanded={showMore}>
            {showMore ? 'Weniger Filter ▴' : 'Mehr Filter ▾'}
            {advancedActive && !showMore && <span className="dot" aria-label="aktiv" />}
          </button>
        </div>

        {showMore && (
          <div className="advanced">
            <label className="field">
              Interpret
              <input list="artist-list" value={artist} onChange={(e) => set({ interpret: e.target.value })} placeholder="z. B. Adele" />
              <datalist id="artist-list">{artists.map((a) => <option key={a} value={a} />)}</datalist>
            </label>
            <label className="field">
              Album / Sammlung
              <input list="album-list" value={album} onChange={(e) => set({ album: e.target.value })} placeholder="z. B. Abbey Road" />
              <datalist id="album-list">{albums.map((a) => <option key={a} value={a} />)}</datalist>
            </label>
            <div className="field">
              Art
              <div className="chips">
                {(['', 'chords', 'tab'] as const).map((t) => (
                  <button key={t || 'all'} className={'chip' + (type === t ? ' active' : '')} onClick={() => set({ art: t })}>
                    {t ? TYPE_LABEL[t] : 'Alle'}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              Stimme
              <div className="chips">
                {myRange ? (
                  <button className={'chip' + (voiceOnly ? ' active' : '')} onClick={() => set({ stimme: voiceOnly ? '' : '1' })}>
                    🎤 Passt zu meiner Stimme
                  </button>
                ) : (
                  <Link to="/singen" className="chip">🎤 Stimmlage festlegen</Link>
                )}
              </div>
            </div>
            <div className="field chord-field">
              Akkorde
              <span className="chord-input">
                {chordFilter.map((c) => (
                  <button key={c} className="chip active small" onClick={() => setChords(chordFilter.filter((x) => x !== c))} title="Entfernen">{c} ×</button>
                ))}
                <input
                  list="chord-list"
                  value={chordInput}
                  onChange={(e) => (allChords.includes(e.target.value) ? addChord(e.target.value) : setChordInput(e.target.value))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ',') {
                      e.preventDefault()
                      addChord(chordInput)
                    } else if (e.key === 'Backspace' && !chordInput && chordFilter.length) setChords(chordFilter.slice(0, -1))
                  }}
                  placeholder={chordFilter.length ? '+ Akkord' : 'z. B. G, C, D'}
                  aria-label="Akkord hinzufügen"
                />
                <datalist id="chord-list">{allChords.map((c) => <option key={c} value={c} />)}</datalist>
              </span>
              <span className="chips">
                <button className={'chip small' + (chordMode === 'alle' ? ' active' : '')} onClick={() => setChords(chordFilter, 'alle')}>enthält</button>
                <button className={'chip small' + (chordMode === 'nur' ? ' active' : '')} onClick={() => setChords(chordFilter, 'nur')}>nur diese</button>
                {profile.knownChords.length > 0 && (
                  <button className="chip small" onClick={() => setChords(profile.knownChords.map(canonical), 'nur')}>✓ Meine Akkorde</button>
                )}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="result-bar">
        <span className="muted">
          {groups.length} {groups.length === 1 ? 'Song' : 'Songs'}
          {anyFilter && <> · <button className="link" onClick={reset}>Filter zurücksetzen</button></>}
        </span>
        <label className="sort">
          <span className="sr-only">Sortieren</span>
          <select value={sort} onChange={(e) => set({ sort: e.target.value === 'level' ? '' : e.target.value })}>
            <option value="level">Leichte zuerst</option>
            <option value="title">A–Z</option>
            <option value="artist">nach Interpret</option>
          </select>
        </label>
      </div>

      {groups.length ? (
        <>
          <ul className="song-list group-list">
            {groups.slice(0, limit).map((g) => <SongGroupRow key={g.key} group={g} status={(id) => stats.status[id]} />)}
          </ul>
          {groups.length > limit && (
            <button className="btn show-more" onClick={() => setLimit((l) => l + PAGE)}>
              Weitere {Math.min(PAGE, groups.length - limit)} von {groups.length - limit} zeigen
            </button>
          )}
        </>
      ) : (
        <p className="empty">
          Nichts gefunden. <button className="link" onClick={reset}>Alle Filter zurücksetzen</button>
        </p>
      )}

      {!anyFilter && <HomeExtras custom={custom} />}
    </main>
  )
}

function HomeExtras({ custom }: { custom: ReturnType<typeof useAllSongs>['custom'] }) {
  const { all } = useAllSongs()
  const lists = useLists()
  const { profile } = useProfile()
  const { stats } = useStats()
  const [message, setMessage] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const recent = useMemo(
    () =>
      Object.entries(stats.views)
        .sort((a, b) => b[1].last - a[1].last)
        .map(([id]) => all.find((s) => s.id === id))
        .filter((s): s is Song => !!s)
        .slice(0, 4),
    [stats.views, all],
  )
  const picks = useMemo(() => {
    if (!profile.onboarded) return []
    const r = recommend(all, profile, stats, [])
    const seen = new Set<string>()
    return [...r.playNow, ...r.oneNewChord, ...r.challenge].filter((x) => !seen.has(x.song.id) && seen.add(x.song.id)).slice(0, 3)
  }, [all, profile, stats])

  const onImport = async (file: File | undefined) => {
    if (!file) return
    try {
      const { songs, lists: ls } = await parseImportFile(file)
      const n = songs.length ? custom.importMany(songs) : 0
      if (ls.length) lists.importMany(ls)
      setMessage(`${n} ${n === 1 ? 'Song' : 'Songs'} und ${ls.length} ${ls.length === 1 ? 'Liste' : 'Listen'} importiert.`)
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Import fehlgeschlagen.')
    }
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <>
      <div className="home-cards home-bottom">
        {recent.length > 0 && (
          <section className="home-card">
            <h2>Weiterspielen</h2>
            <ul className="mini-list">
              {recent.map((s) => (
                <li key={s.id}>
                  <Link to={`/song/${s.id}`}>
                    <span>{s.title}</span>
                    <DifficultyBadge level={s.difficulty} compact />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className="home-card accent">
          <h2>Für dich</h2>
          {picks.length ? (
            <ul className="mini-list">
              {picks.map((r) => (
                <li key={r.song.id}>
                  <Link to={`/song/${r.song.id}`}>
                    <span>{r.song.title}</span>
                    <small className="muted">{r.reasons[0]}</small>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Sag uns dein Level und deine Akkorde – wir schlagen dir passende Songs vor.</p>
          )}
          <Link to="/fuer-dich" className="btn primary">{profile.onboarded ? 'Alle Empfehlungen' : 'Empfehlungen einrichten'}</Link>
        </section>
        <section className="home-card">
          <h2>Neu an der Gitarre?</h2>
          <p className="muted">Die ersten Akkorde, Wechsel üben, Rhythmus – kurz erklärt.</p>
          <Link to="/tipps" className="btn">🌱 Tipps für Einsteiger</Link>
        </section>
      </div>

      <section className="own-box">
        <div>
          <h2>Meine Tabs</h2>
          <p>
            {custom.songs.length
              ? `${custom.songs.length} ${custom.songs.length === 1 ? 'eigener Song' : 'eigene Songs'} in diesem Browser.`
              : 'Akkordblatt kopieren, einfügen, fertig – deine Songs mit Text bleiben nur in deinem Browser.'}
          </p>
          {message && <p className="notice" role="status">{message}</p>}
        </div>
        <div className="own-actions">
          <Link to="/einfuegen" className="btn primary">📋 Song einfügen</Link>
          <Link to="/neu" className="btn">Von Hand anlegen</Link>
          <button className="btn" onClick={() => exportSongs(custom.songs, lists.lists)}>Sichern (JSON)</button>
          <button className="btn" onClick={() => fileRef.current?.click()}>Importieren</button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => onImport(e.target.files?.[0])} />
        </div>
        <p className="muted export-hint">„Sichern“ ist für deine eigene Sicherung oder deine anderen Geräte gedacht, nicht zum Weitergeben geschützter Songs.</p>
        <PrivateNotice compact />
      </section>

      <details className="sources">
        <summary>Freie Quellen für weitere Stücke</summary>
        <p className="muted">
          Legal frei verfügbare Noten und Tabs gemeinfreier Musik – übernehmen kannst du sie über „Eigenen Tab anlegen“.
        </p>
        <ul>
          <li><a href="https://imslp.org/wiki/Category:For_guitar" target="_blank" rel="noreferrer">IMSLP</a> – gemeinfreie Noten, große Gitarren-Sammlung</li>
          <li><a href="https://www.mutopiaproject.org/cgibin/make-table.cgi?Instrument=Guitar" target="_blank" rel="noreferrer">Mutopia Project</a> – freie, neu gesetzte Noten für Gitarre</li>
          <li><a href="https://www.classtab.org/" target="_blank" rel="noreferrer">ClassTab</a> – kostenlose Tabs klassischer Gitarrenstücke</li>
          <li><a href="https://www.traditionalmusic.co.uk/" target="_blank" rel="noreferrer">Traditional Music Library</a> – Texte und Akkorde von Volksliedern</li>
        </ul>
      </details>
    </>
  )
}
