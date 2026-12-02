import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { canonical, COMMON_CHORDS, shapeFor } from '../lib/chords'
import { useAllSongs } from '../lib/songs'
import { songChords } from '../lib/recommend'
import { useProfile } from '../lib/profile'
import { ChordDiagram } from '../components/ChordDiagram'

const ROOTS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']
const rootOf = (c: string) => (c[1] === '#' || c[1] === 'b' ? c.slice(0, 2) : c[0])

export function ChordLibrary() {
  const { all } = useAllSongs()
  const { profile, toggleChord } = useProfile()
  const [root, setRoot] = useState('')
  const [onlyKnown, setOnlyKnown] = useState<'all' | 'known' | 'new'>('all')

  // Akkord → Songs, die ihn verwenden
  const usage = useMemo(() => {
    const map = new Map<string, number>()
    for (const s of all) for (const c of songChords(s)) map.set(c, (map.get(c) ?? 0) + 1)
    return map
  }, [all])

  const chords = useMemo(() => {
    const set = new Set([...COMMON_CHORDS.map(canonical), ...usage.keys()])
    const known = new Set(profile.knownChords.map(canonical))
    return [...set]
      .filter((c) => shapeFor(c))
      .filter((c) => !root || rootOf(c) === root)
      .filter((c) => onlyKnown === 'all' || (onlyKnown === 'known') === known.has(c))
      .sort((a, b) => ROOTS.indexOf(rootOf(a)) - ROOTS.indexOf(rootOf(b)) || a.length - b.length || a.localeCompare(b))
  }, [usage, root, onlyKnown, profile.knownChords])

  const known = new Set(profile.knownChords.map(canonical))

  return (
    <main className="page chord-lib">
      <h1>Akkord-Lexikon</h1>
      <p className="muted">
        Alle Griffe aus der Bibliothek und die wichtigsten Standardgriffe. Griffbild anklicken zum Anhören, „kann ich“ markieren für bessere
        Empfehlungen, Songzahl anklicken für alle Songs mit diesem Akkord.
      </p>
      <div className="filter-row lib-filters">
        <div className="chips">
          <button className={'chip' + (!root ? ' active' : '')} onClick={() => setRoot('')}>Alle</button>
          {ROOTS.map((r) => (
            <button key={r} className={'chip' + (root === r ? ' active' : '')} onClick={() => setRoot(root === r ? '' : r)}>{r}</button>
          ))}
        </div>
        <div className="chips">
          {(['all', 'known', 'new'] as const).map((k) => (
            <button key={k} className={'chip' + (onlyKnown === k ? ' active' : '')} onClick={() => setOnlyKnown(k)}>
              {{ all: 'Alle Griffe', known: 'Kann ich', new: 'Noch lernen' }[k]}
            </button>
          ))}
        </div>
      </div>
      <div className="chord-grid">
        {chords.map((c) => {
          const n = usage.get(c) ?? 0
          const isKnown = known.has(c)
          return (
            <div key={c} className={'chord-card' + (isKnown ? ' known' : '')}>
              <ChordDiagram name={c} lefty={profile.leftHanded} />
              {n > 0 ? (
                <Link to={`/suche?akkorde=${encodeURIComponent(c)}`} className="chord-uses">{n} {n === 1 ? 'Song' : 'Songs'}</Link>
              ) : (
                <span className="chord-uses muted">–</span>
              )}
              <button className={'chip small' + (isKnown ? ' active' : '')} onClick={() => toggleChord(c)} aria-pressed={isKnown}>
                {isKnown ? '✓ kann ich' : 'kann ich'}
              </button>
            </div>
          )
        })}
      </div>
      {!chords.length && <p className="empty">Keine Griffe für diesen Filter.</p>}
    </main>
  )
}
