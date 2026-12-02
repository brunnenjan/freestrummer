import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Difficulty, Song, SongType } from '../types'
import { DIFFICULTIES, DIFFICULTY_LABEL, GENRES, TYPE_LABEL } from '../types'
import { DifficultyBadge } from '../components/DifficultyBadge'
import { useAllSongs } from '../lib/songs'
import { exportSongs, parseImportFile, useLocalSetting } from '../lib/storage'
import { useLists } from '../lib/lists'
import { useProfile, useStats } from '../lib/profile'
import { recommend } from '../lib/recommend'

type SortMode = 'difficulty' | 'title' | 'genre'

export function Library() {
  const { all, custom } = useAllSongs()
  const lists = useLists()
  const { profile } = useProfile()
  const { stats } = useStats()
  const recent = useMemo(
    () =>
      Object.entries(stats.views)
        .sort((a, b) => b[1].last - a[1].last)
        .map(([id]) => all.find((s) => s.id === id))
        .filter((s): s is Song => !!s)
        .slice(0, 4),
    [stats.views, all],
  )
  const topPicks = useMemo(() => {
    if (!profile.onboarded) return []
    const r = recommend(all, profile, stats, [])
    const seen = new Set<string>()
    return [...r.playNow, ...r.oneNewChord, ...r.challenge].filter((x) => !seen.has(x.song.id) && seen.add(x.song.id)).slice(0, 3)
  }, [all, profile, stats])
  const [query, setQuery] = useState('')
  const [levels, setLevels] = useLocalSetting<Difficulty[]>('filter.levels', [])
  const [type, setType] = useLocalSetting<SongType | 'all'>('filter.type', 'all')
  const [sort, setSort] = useLocalSetting<SortMode>('sort', 'difficulty')
  const [genre, setGenre] = useLocalSetting<string>('filter.genre', '')
  const [message, setMessage] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return all.filter(
      (s) =>
        (!levels.length || levels.includes(s.difficulty)) &&
        (type === 'all' || s.type === type) &&
        (!genre || (s.genre ?? []).includes(genre as never)) &&
        (!q || `${s.title} ${s.artist} ${s.key ?? ''} ${s.album ?? ''} ${(s.genre ?? []).join(' ')}`.toLowerCase().includes(q)),
    )
  }, [all, query, levels, type, genre])
  const usedGenres = useMemo(() => GENRES.filter((g) => all.some((s) => s.genre?.includes(g))), [all])

  const groups = useMemo(() => {
    const byTitle = (a: Song, b: Song) => a.title.localeCompare(b.title, 'de')
    if (sort === 'title') return [{ key: 'all', label: 'Alle Songs A–Z', songs: [...filtered].sort(byTitle) }]
    if (sort === 'genre') {
      const out = GENRES.map((g) => ({ key: 'genre:' + g, label: g as string, songs: filtered.filter((s) => s.genre?.[0] === g).sort(byTitle) }))
      out.push({ key: 'genre:-', label: 'Ohne Genre', songs: filtered.filter((s) => !s.genre?.length).sort(byTitle) })
      return out.filter((g) => g.songs.length)
    }
    return DIFFICULTIES.map((d) => ({
      key: d,
      label: DIFFICULTY_LABEL[d],
      songs: filtered.filter((s) => s.difficulty === d).sort(byTitle),
    })).filter((g) => g.songs.length)
  }, [filtered, sort])

  const toggleLevel = (d: Difficulty) =>
    setLevels(levels.includes(d) ? levels.filter((x) => x !== d) : [...levels, d])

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
    <main className="page library">
      <section className="hero">
        <h1>Akkorde & Tabs zum Mitspielen</h1>
        <p>
          Freie Songs aus Folk, Klassik und Tradition plus Akkord-Charts zu Pop-Hits – sortiert nach Schwierigkeit, mit Auto-Scroll,
          Transponieren und Griffbildern. Eigene Tabs bleiben lokal in deinem Browser.
        </p>
      </section>

      <div className="filters" role="search">
        <input
          type="search"
          className="search"
          placeholder="Titel, Interpret, Album, Genre oder Tonart …"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Suche"
        />
        <div className="filter-row">
          <div className="chips" aria-label="Schwierigkeit">
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                className={'chip' + (levels.includes(d) ? ' active' : '')}
                aria-pressed={levels.includes(d)}
                onClick={() => toggleLevel(d)}
              >
                <DifficultyBadge level={d} compact /> {DIFFICULTY_LABEL[d]}
              </button>
            ))}
          </div>
          <div className="chips" aria-label="Art">
            {(['all', 'chords', 'tab'] as const).map((t) => (
              <button
                key={t}
                className={'chip' + (type === t ? ' active' : '')}
                aria-pressed={type === t}
                onClick={() => setType(t)}
              >
                {t === 'all' ? 'Alle' : TYPE_LABEL[t]}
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
          <label className="sort">
            Sortieren
            <select value={sort} onChange={(e) => setSort(e.target.value as SortMode)}>
              <option value="difficulty">nach Schwierigkeit</option>
              <option value="title">nach Titel</option>
              <option value="genre">nach Genre</option>
            </select>
          </label>
        </div>
      </div>

      {groups.length === 0 && (
        <p className="empty">
          Nichts gefunden. <button className="link" onClick={() => { setQuery(''); setLevels([]); setType('all'); setGenre('') }}>Filter zurücksetzen</button>
        </p>
      )}

      {groups.map((g) => (
        <section key={g.key} className="group">
          <h2 className="group-title">
            {DIFFICULTIES.includes(g.key as Difficulty) && <DifficultyBadge level={g.key as Difficulty} compact />}
            {g.label} <span className="count">{g.songs.length}</span>
          </h2>
          <ul className="song-list">
            {g.songs.map((s) => (
              <li key={s.id}>
                <Link to={`/song/${s.id}`} className="song-row">
                  <span className="song-main">
                    <span className="song-title">{s.title}</span>
                    <span className="song-artist">
                      {s.artist}
                      {s.version && <> · <em>{s.version}</em></>}
                    </span>
                  </span>
                  <span className="song-meta">
                    {s.custom && <span className="tag tag-own">Eigener</span>}
                    <span className={'tag tag-' + s.type}>{TYPE_LABEL[s.type]}</span>
                    {s.key && <span className="tag tag-key">{s.key}</span>}
                    <DifficultyBadge level={s.difficulty} compact />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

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
                  {stats.status[s.id] && <span className={'status-dot ' + stats.status[s.id]} title={stats.status[s.id] === 'mastered' ? 'Kann ich' : 'Übe ich'} />}
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className="home-card accent">
          <h2>Für dich</h2>
          {topPicks.length ? (
            <ul className="mini-list">
              {topPicks.map((r) => (
                <li key={r.song.id}>
                  <Link to={`/song/${r.song.id}`}>
                    <span>{r.song.title}</span>
                    <small className="muted">{r.reasons[0]}</small>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Sag uns dein Level und deine Akkorde – wir schlagen dir passende Stücke vor.</p>
          )}
          <Link to="/fuer-dich" className="btn primary">{profile.onboarded ? 'Alle Empfehlungen' : 'Empfehlungen einrichten'}</Link>
        </section>
        <section className="home-card tools">
          <h2>Werkzeuge</h2>
          <Link to="/tipps" className="tool-link">🌱 Tipps für Einsteiger</Link>
          <Link to="/singen" className="tool-link">🎤 Songs für deine Stimme</Link>
          <Link to="/akkorde" className="tool-link">🎼 Akkord-Lexikon</Link>
          <Link to="/stimmen" className="tool-link">🎚 Stimmgerät</Link>
          <Link to="/suche" className="tool-link">🔎 Suche nach Interpret, Song & Akkord</Link>
          <Link to="/listen" className="tool-link">♥ Meine Listen</Link>
        </section>
      </div>

      <section className="own-box">
        <div>
          <h2>Meine Tabs</h2>
          <p>
            {custom.songs.length
              ? `${custom.songs.length} eigene ${custom.songs.length === 1 ? 'Song' : 'Songs'} in diesem Browser gespeichert.`
              : 'Noch keine eigenen Songs. Schreib oder füge ein Akkordblatt oder einen Tab ein.'}
          </p>
          {message && <p className="notice" role="status">{message}</p>}
        </div>
        <div className="own-actions">
          <Link to="/neu" className="btn primary">+ Eigenen Tab anlegen</Link>
          <button className="btn" onClick={() => exportSongs(custom.songs, lists.lists)}>
            Exportieren (JSON)
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}>Importieren</button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => onImport(e.target.files?.[0])}
          />
        </div>
      </section>
      <section className="sources">
        <h2>Freie Quellen für weitere Stücke</h2>
        <p className="muted">
          Hier gibt es legal frei verfügbare Noten und Tabs gemeinfreier Musik. Was du dort findest, kannst du für dich
          über „Eigenen Tab anlegen“ übernehmen.
        </p>
        <ul>
          <li><a href="https://imslp.org/wiki/Category:For_guitar" target="_blank" rel="noreferrer">IMSLP</a> – gemeinfreie Noten, große Gitarren-Sammlung (Sor, Giuliani, Carcassi, Tárrega …)</li>
          <li><a href="https://www.mutopiaproject.org/cgibin/make-table.cgi?Instrument=Guitar" target="_blank" rel="noreferrer">Mutopia Project</a> – freie, neu gesetzte Noten für Gitarre</li>
          <li><a href="https://www.classtab.org/" target="_blank" rel="noreferrer">ClassTab</a> – kostenlose Tabs klassischer Gitarrenstücke</li>
          <li><a href="https://www.traditionalmusic.co.uk/" target="_blank" rel="noreferrer">Traditional Music Library</a> – Texte und Akkorde von Volksliedern</li>
        </ul>
      </section>
    </main>
  )
}
