import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Difficulty, SongType } from '../types'
import { DIFFICULTIES, DIFFICULTY_LABEL, TYPE_LABEL } from '../types'
import { DifficultyBadge } from '../components/DifficultyBadge'
import { artistName, groupSongs, matches, norm, useAllSongs } from '../lib/songs'

type SortKey = 'artist' | 'title' | 'level'

export function Search() {
  const { all } = useAllSongs()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const artist = params.get('interpret') ?? ''
  const title = params.get('song') ?? ''
  const level = (params.get('level') ?? '') as Difficulty | ''
  const type = (params.get('art') ?? '') as SongType | ''
  const sort = (params.get('sort') ?? 'artist') as SortKey
  const desc = params.get('dir') === 'desc'

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const artists = useMemo(() => {
    const counts = new Map<string, number>()
    for (const g of groupSongs(all)) {
      const a = artistName(g.artist)
      counts.set(a, (counts.get(a) ?? 0) + 1)
    }
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], 'de'))
  }, [all])

  const rows = useMemo(() => {
    const songs = all.filter(
      (s) =>
        (!level || s.difficulty === level) &&
        (!type || s.type === type) &&
        (!artist || matches(s.artist, artist)) &&
        (!title || matches(s.title, title)) &&
        (!q || matches(`${s.title} ${s.artist} ${s.key ?? ''} ${s.version ?? ''}`, q)),
    )
    const groups = groupSongs(songs)
    const minLevel = (g: (typeof groups)[number]) => DIFFICULTIES.indexOf(g.versions[0].difficulty)
    const cmp = {
      artist: (a: (typeof groups)[number], b: (typeof groups)[number]) =>
        norm(artistName(a.artist)).localeCompare(norm(artistName(b.artist)), 'de') || a.title.localeCompare(b.title, 'de'),
      title: (a: (typeof groups)[number], b: (typeof groups)[number]) => a.title.localeCompare(b.title, 'de'),
      level: (a: (typeof groups)[number], b: (typeof groups)[number]) => minLevel(a) - minLevel(b) || a.title.localeCompare(b.title, 'de'),
    }[sort]
    groups.sort(cmp)
    if (desc) groups.reverse()
    return groups
  }, [all, q, artist, title, level, type, sort, desc])

  const sortBy = (key: SortKey) => {
    const next = new URLSearchParams(params)
    next.set('sort', key)
    if (sort === key && !desc) next.set('dir', 'desc')
    else next.delete('dir')
    setParams(next, { replace: true })
  }
  const arrow = (key: SortKey) => (sort === key ? (desc ? ' ↓' : ' ↑') : '')
  const versionCount = rows.reduce((n, g) => n + g.versions.length, 0)
  const anyFilter = q || artist || title || level || type

  return (
    <main className="page search-page">
      <h1>Songs suchen</h1>

      <div className="filters search-filters" role="search">
        <label className="field grow">
          Interpret / Komponist
          <input
            list="artist-list"
            value={artist}
            onChange={(e) => set('interpret', e.target.value)}
            placeholder="z. B. Beethoven, Traditionell …"
          />
          <datalist id="artist-list">
            {artists.map(([a]) => <option key={a} value={a} />)}
          </datalist>
        </label>
        <label className="field grow">
          Song
          <input value={title} onChange={(e) => set('song', e.target.value)} placeholder="z. B. Amazing Grace" />
        </label>
        <label className="field grow">
          Alles durchsuchen
          <input type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder="Titel, Interpret, Tonart …" />
        </label>
        <div className="filter-row">
          <div className="chips" aria-label="Schwierigkeit">
            <button className={'chip' + (!level ? ' active' : '')} onClick={() => set('level', '')}>Alle Level</button>
            {DIFFICULTIES.map((d) => (
              <button key={d} className={'chip' + (level === d ? ' active' : '')} onClick={() => set('level', level === d ? '' : d)}>
                <DifficultyBadge level={d} compact /> {DIFFICULTY_LABEL[d]}
              </button>
            ))}
          </div>
          <div className="chips" aria-label="Art">
            {(['', 'chords', 'tab'] as const).map((t) => (
              <button key={t || 'all'} className={'chip' + (type === t ? ' active' : '')} onClick={() => set('art', t)}>
                {t ? TYPE_LABEL[t] : 'Alle'}
              </button>
            ))}
          </div>
          {anyFilter && (
            <button className="link" onClick={() => setParams(new URLSearchParams(), { replace: true })}>Zurücksetzen</button>
          )}
        </div>
      </div>

      <div className="artist-index" aria-label="Interpreten">
        {artists.map(([a, n]) => (
          <button
            key={a}
            className={'chip small' + (norm(artist) === norm(a) ? ' active' : '')}
            onClick={() => set('interpret', norm(artist) === norm(a) ? '' : a)}
          >
            {a} <span className="count">{n}</span>
          </button>
        ))}
      </div>

      <p className="muted result-count">
        {rows.length} {rows.length === 1 ? 'Song' : 'Songs'} · {versionCount} {versionCount === 1 ? 'Version' : 'Versionen'}
      </p>

      {rows.length ? (
        <table className="song-table">
          <thead>
            <tr>
              <th><button onClick={() => sortBy('artist')}>Interpret{arrow('artist')}</button></th>
              <th><button onClick={() => sortBy('title')}>Song{arrow('title')}</button></th>
              <th><button onClick={() => sortBy('level')}>Versionen & Level{arrow('level')}</button></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((g) => (
              <tr key={g.key}>
                <td className="col-artist">
                  <button className="link-plain" onClick={() => set('interpret', artistName(g.artist))} title="Nur diesen Interpreten zeigen">
                    {artistName(g.artist)}
                  </button>
                </td>
                <td className="col-title">
                  <Link to={`/song/${g.versions[0].id}`}>{g.title}</Link>
                </td>
                <td className="col-versions">
                  {g.versions.map((v) => (
                    <Link key={v.id} to={`/song/${v.id}`} className="version-pill" title={v.version ?? TYPE_LABEL[v.type]}>
                      <DifficultyBadge level={v.difficulty} compact />
                      <span>{v.version ?? TYPE_LABEL[v.type]}</span>
                      {v.custom && <span className="tag tag-own">Eigener</span>}
                    </Link>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="empty">Keine Treffer. Versuch einen kürzeren Suchbegriff.</p>
      )}
    </main>
  )
}
