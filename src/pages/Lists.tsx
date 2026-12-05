import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FAVORITES_ID, useLists } from '../lib/lists'
import { matches, useAllSongs } from '../lib/songs'
import { SourceBadge } from '../components/Legal'
import { DifficultyBadge } from '../components/DifficultyBadge'
import { TYPE_LABEL } from '../types'

export function Lists() {
  const { lists, create } = useLists()
  const { all } = useAllSongs()
  const [name, setName] = useState('')
  const navigate = useNavigate()

  return (
    <main className="page lists-page">
      <h1>Meine Listen</h1>
      <p className="muted">Stell dir Setlists, Übungspläne oder Favoriten zusammen. Listen werden in diesem Browser gespeichert und beim Sichern auf der Startseite (unter „Meine Tabs“) mitgespeichert.</p>

      <form
        className="new-list"
        onSubmit={(e) => {
          e.preventDefault()
          if (!name.trim()) return
          const id = create(name)
          setName('')
          navigate(`/listen/${id}`)
        }}
      >
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name der neuen Liste, z. B. Lagerfeuer" aria-label="Name der neuen Liste" />
        <button className="btn primary" type="submit" disabled={!name.trim()}>Liste anlegen</button>
      </form>

      <ul className="song-list">
        {lists.map((l) => {
          const songs = l.songIds.map((id) => all.find((s) => s.id === id)).filter(Boolean)
          return (
            <li key={l.id}>
              <Link to={`/listen/${l.id}`} className="song-row">
                <span className="song-main">
                  <span className="song-title">{l.id === FAVORITES_ID ? '♥ ' : ''}{l.name}</span>
                  <span className="song-artist">
                    {songs.length ? songs.slice(0, 4).map((s) => s!.title).join(' · ') + (songs.length > 4 ? ' …' : '') : 'Noch leer'}
                  </span>
                </span>
                <span className="song-meta"><span className="tag">{songs.length} {songs.length === 1 ? 'Song' : 'Songs'}</span></span>
              </Link>
            </li>
          )
        })}
      </ul>
    </main>
  )
}

export function ListDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { lists, rename, remove, toggleSong, move } = useLists()
  const { all } = useAllSongs()
  const list = lists.find((l) => l.id === id)
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')

  const songs = useMemo(
    () => (list ? list.songIds.map((sid) => all.find((s) => s.id === sid)).filter((s) => !!s) : []),
    [list, all],
  )
  const candidates = useMemo(() => {
    if (!query.trim() || !list) return []
    return all
      .filter((s) => !list.songIds.includes(s.id) && matches(`${s.title} ${s.artist} ${s.version ?? ''}`, query))
      .slice(0, 8)
  }, [all, list, query])

  if (!list) {
    return (
      <main className="page">
        <h1>Liste nicht gefunden</h1>
        <p><Link to="/listen">Zu meinen Listen</Link></p>
      </main>
    )
  }

  const missing = list.songIds.length - songs.length
  const isFav = list.id === FAVORITES_ID

  return (
    <main className="page lists-page">
      <p><Link to="/listen">← Meine Listen</Link></p>
      <div className="list-head">
        {editing ? (
          <form
            className="new-list"
            onSubmit={(e) => {
              e.preventDefault()
              rename(list.id, name)
              setEditing(false)
            }}
          >
            <input value={name} onChange={(e) => setName(e.target.value)} autoFocus aria-label="Listenname" />
            <button className="btn primary" type="submit">Speichern</button>
            <button className="btn" type="button" onClick={() => setEditing(false)}>Abbrechen</button>
          </form>
        ) : (
          <h1>{isFav ? '♥ ' : ''}{list.name}</h1>
        )}
        <div className="own-actions">
          {songs.length > 0 && (
            <Link className="btn primary" to={`/song/${songs[0].id}?liste=${list.id}`}>▶ Liste spielen</Link>
          )}
          {!isFav && !editing && (
            <>
              <button className="btn" onClick={() => { setName(list.name); setEditing(true) }}>Umbenennen</button>
              <button
                className="btn danger"
                onClick={() => {
                  if (confirm(`Liste „${list.name}“ löschen? Die Songs selbst bleiben erhalten.`)) {
                    remove(list.id)
                    navigate('/listen')
                  }
                }}
              >
                Löschen
              </button>
            </>
          )}
        </div>
      </div>

      {songs.length ? (
        <ol className="song-list ordered">
          {songs.map((s, i) => (
            <li key={s.id} className="list-item">
              <span className="list-pos">{i + 1}</span>
              <Link to={`/song/${s.id}?liste=${list.id}`} className="song-row">
                <span className="song-main">
                  <span className="song-title">{s.title}</span>
                  <span className="song-artist">{s.artist}{s.version && <> · <em>{s.version}</em></>}</span>
                </span>
                <span className="song-meta">
                  {s.custom && <SourceBadge song={s} />}
                  <span className={'tag tag-' + s.type}>{TYPE_LABEL[s.type]}</span>
                  <DifficultyBadge level={s.difficulty} compact />
                </span>
              </Link>
              <span className="list-tools">
                <button className="btn icon" onClick={() => move(list.id, i, -1)} disabled={i === 0} aria-label="Nach oben">↑</button>
                <button className="btn icon" onClick={() => move(list.id, i, 1)} disabled={i === songs.length - 1} aria-label="Nach unten">↓</button>
                <button className="btn icon danger" onClick={() => toggleSong(list.id, s.id)} aria-label="Aus Liste entfernen">×</button>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="empty">Diese Liste ist noch leer. Füge unten Songs hinzu oder nutze „+ Liste“ in der Songansicht.</p>
      )}
      {missing > 0 && <p className="muted">{missing} Song(s) dieser Liste gibt es nicht mehr.</p>}

      <section className="add-to-list">
        <h2>Songs hinzufügen</h2>
        <input type="search" className="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Song oder Interpret suchen …" />
        {candidates.length > 0 && (
          <ul className="song-list">
            {candidates.map((s) => (
              <li key={s.id}>
                <button className="song-row as-button" onClick={() => toggleSong(list.id, s.id)}>
                  <span className="song-main">
                    <span className="song-title">{s.title}</span>
                    <span className="song-artist">{s.artist}{s.version && <> · <em>{s.version}</em></>}</span>
                  </span>
                  <span className="song-meta">
                    <DifficultyBadge level={s.difficulty} compact />
                    <span className="btn icon">+</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
