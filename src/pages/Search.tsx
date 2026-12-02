import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Difficulty, SongType } from '../types'
import { DIFFICULTIES, DIFFICULTY_LABEL, TYPE_LABEL } from '../types'
import { DifficultyBadge } from '../components/DifficultyBadge'
import { artistName, groupSongs, matches, norm, useAllSongs } from '../lib/songs'
import { songChords, missingChords } from '../lib/recommend'
import { canonical, isChord } from '../lib/chords'
import { useProfile } from '../lib/profile'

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
  const chordFilter = (params.get('akkorde') ?? '').split(',').map((c) => c.trim()).filter(Boolean).map(canonical)
  const chordMode = params.get('modus') === 'nur' ? 'nur' : 'alle'
  const [chordInput, setChordInput] = useState('')
  const { profile } = useProfile()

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

  const allChords = useMemo(() => {
    const set = new Set<string>()
    for (const s of all) songChords(s).forEach((c) => set.add(c))
    return [...set].sort((a, b) => a.localeCompare(b))
  }, [all])

  const setChords = (list: string[], mode = chordMode) => {
    const next = new URLSearchParams(params)
    if (list.length) next.set('akkorde', [...new Set(list)].join(','))
    else next.delete('akkorde')
    if (mode === 'nur') next.set('modus', 'nur')
    else next.delete('modus')
    setParams(next, { replace: true })
  }
  const addChord = (raw: string) => {
    const c = raw.trim()
    if (!c || !isChord(c)) return
    setChords([...chordFilter, canonical(c)])
    setChordInput('')
  }

  const rows = useMemo(() => {
    const wanted = new Set(chordFilter)
    const chordOk = (song: (typeof all)[number]) => {
      if (!wanted.size) return true
      const cs = songChords(song)
      if (chordMode === 'nur') return cs.length > 0 && missingChords(song, wanted).length === 0
      return chordFilter.every((c) => cs.includes(c))
    }
    const songs = all.filter(
      (s) =>
        (!level || s.difficulty === level) &&
        (!type || s.type === type) &&
        (!artist || matches(s.artist, artist)) &&
        (!title || matches(s.title, title)) &&
        (!q || matches(`${s.title} ${s.artist} ${s.key ?? ''} ${s.version ?? ''}`, q)) &&
        chordOk(s),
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, q, artist, title, level, type, sort, desc, params.get('akkorde'), chordMode])

  const sortBy = (key: SortKey) => {
    const next = new URLSearchParams(params)
    next.set('sort', key)
    if (sort === key && !desc) next.set('dir', 'desc')
    else next.delete('dir')
    setParams(next, { replace: true })
  }
  const arrow = (key: SortKey) => (sort === key ? (desc ? ' ↓' : ' ↑') : '')
  const versionCount = rows.reduce((n, g) => n + g.versions.length, 0)
  const anyFilter = q || artist || title || level || type || chordFilter.length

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
        <div className="chord-filter">
          <label className="field">
            Akkorde
            <span className="chord-input">
              {chordFilter.map((c) => (
                <button key={c} className="chip active small" onClick={() => setChords(chordFilter.filter((x) => x !== c))} title="Entfernen">
                  {c} ×
                </button>
              ))}
              <input
                list="chord-list"
                value={chordInput}
                onChange={(e) => {
                  const v = e.target.value
                  if (allChords.includes(v)) addChord(v)
                  else setChordInput(v)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ',') {
                    e.preventDefault()
                    addChord(chordInput)
                  } else if (e.key === 'Backspace' && !chordInput && chordFilter.length) {
                    setChords(chordFilter.slice(0, -1))
                  }
                }}
                placeholder={chordFilter.length ? '+ Akkord' : 'z. B. Am, C, G …'}
                aria-label="Akkord hinzufügen"
              />
              <datalist id="chord-list">
                {allChords.map((c) => <option key={c} value={c} />)}
              </datalist>
            </span>
          </label>
          <div className="seg-control" role="group" aria-label="Akkord-Modus">
            <button className={chordMode === 'alle' ? 'active' : ''} onClick={() => setChords(chordFilter, 'alle')} title="Songs, in denen alle gewählten Akkorde vorkommen">
              enthält
            </button>
            <button className={chordMode === 'nur' ? 'active' : ''} onClick={() => setChords(chordFilter, 'nur')} title="Songs, die nur mit diesen Akkorden spielbar sind">
              nur diese
            </button>
          </div>
          {profile.knownChords.length > 0 && (
            <button className="btn" onClick={() => setChords(profile.knownChords.map(canonical), 'nur')} title="Alle Songs, die du mit deinen Akkorden spielen kannst">
              ✓ Mit meinen Akkorden spielbar
            </button>
          )}
        </div>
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
              <th className="col-chords">Akkorde</th>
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
                <td className="col-chords">
                  {songChords(g.versions[0]).slice(0, 8).map((c) => (
                    <button
                      key={c}
                      className={'mini-chord' + (chordFilter.includes(c) ? ' on' : '')}
                      onClick={() => (chordFilter.includes(c) ? setChords(chordFilter.filter((x) => x !== c)) : setChords([...chordFilter, c]))}
                      title={`Nach ${c} filtern`}
                    >
                      {c}
                    </button>
                  ))}
                  {songChords(g.versions[0]).length > 8 && <span className="muted"> …</span>}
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
