import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { GENRES } from '../types'
import { artistName, groupSongs, songsByArtist, useAllSongs } from '../lib/songs'
import { useStats } from '../lib/profile'
import { SongGroupRow } from '../components/SongGroupRow'

export function Artist() {
  const { name = '' } = useParams()
  const { all } = useAllSongs()
  const { stats } = useStats()
  const songs = useMemo(() => songsByArtist(all, name), [all, name])
  const groups = useMemo(() => groupSongs(songs).sort((a, b) => a.title.localeCompare(b.title, 'de')), [songs])
  const display = songs[0] ? artistName(songs[0].artist) : name
  const genres = GENRES.filter((g) => songs.some((s) => s.genre?.includes(g)))
  const albums = [...new Set(songs.map((s) => s.album).filter(Boolean))]

  // Ähnliche Interpreten: gleiche Genres, nach Überschneidung sortiert
  const related = useMemo(() => {
    const score = new Map<string, number>()
    for (const s of all) {
      const a = artistName(s.artist)
      if (songsByArtist(songs, a).length) continue
      if (/^(traditionell|anonym)/i.test(a)) continue
      const overlap = (s.genre ?? []).filter((g) => genres.includes(g)).length
      if (overlap) score.set(a, (score.get(a) ?? 0) + overlap)
    }
    return [...score.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([a]) => a)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, songs])

  if (!songs.length) {
    return (
      <main className="page">
        <h1>{name}</h1>
        <p className="empty">Keine Songs von diesem Interpreten. <Link to="/">Zu allen Songs</Link></p>
      </main>
    )
  }

  return (
    <main className="page artist-page">
      <p className="crumbs"><Link to="/">Songs</Link> › Interpret</p>
      <h1>{display}</h1>
      <p className="muted artist-facts">
        {groups.length} {groups.length === 1 ? 'Song' : 'Songs'}
        {genres.length > 0 && <> · {genres.map((g) => <Link key={g} to={`/?genre=${encodeURIComponent(g)}`} className="tag tag-genre">{g}</Link>)}</>}
      </p>
      {albums.length > 0 && <p className="muted small">Alben & Sammlungen: {albums.join(' · ')}</p>}

      <ul className="song-list group-list">
        {groups.map((g) => <SongGroupRow key={g.key} group={g} hideArtist status={(id) => stats.status[id]} />)}
      </ul>

      {related.length > 0 && (
        <section className="related">
          <h2>Ähnliche Interpreten</h2>
          <div className="chips">
            {related.map((a) => <Link key={a} to={`/interpret/${encodeURIComponent(a)}`} className="chip">{a}</Link>)}
          </div>
        </section>
      )}
    </main>
  )
}
