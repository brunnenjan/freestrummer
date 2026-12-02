import { shapeFor } from '../lib/chords'
import { strum } from '../lib/audio'

const STRINGS = 6
const FRETS = 5
const X0 = 14
const DX = 12
const Y0 = 24
const DY = 14

interface Props {
  name: string
  lefty?: boolean
  /** Klick spielt den Akkord ab (Standard: an) */
  playable?: boolean
}

export function ChordDiagram({ name, lefty = false, playable = true }: Props) {
  const raw = shapeFor(name)
  const shape = raw && lefty ? { ...raw, frets: [...raw.frets].reverse() } : raw
  const width = X0 * 2 + DX * (STRINGS - 1) + 8
  const height = Y0 + DY * FRETS + 8

  if (!shape) {
    return (
      <figure className="chord-diagram unknown" title={`Kein Griffbild für ${name}`}>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${name}: kein Griffbild`}>
          <text x={width / 2} y={height / 2 + 4} textAnchor="middle" className="cd-unknown">?</text>
        </svg>
        <span className="cd-name">{name}</span>
      </figure>
    )
  }

  const fretted = shape.frets.filter((f) => f > 0)
  const max = Math.max(0, ...fretted)
  const base = max <= 4 ? 1 : Math.min(...fretted)
  const rel = (f: number) => f - base + 1
  const xs = (i: number) => X0 + i * DX
  const fy = (r: number) => Y0 + (r - 0.5) * DY

  const barre = shape.barre
  let barreEl = null
  if (barre) {
    const idx = shape.frets.map((f, i) => (f === barre ? i : -1)).filter((i) => i >= 0)
    if (idx.length >= 2) {
      const first = idx[0]
      const last = idx[idx.length - 1]
      barreEl = (
        <rect
          x={xs(first) - 4.5}
          y={fy(rel(barre)) - 4.5}
          width={xs(last) - xs(first) + 9}
          height={9}
          rx={4.5}
          className="cd-dot"
        />
      )
    }
  }

  const Tag = playable ? 'button' : 'figure'
  return (
    <Tag
      className="chord-diagram"
      {...(playable ? { type: 'button' as const, onClick: () => strum(raw!.frets), title: `${name} anhören` } : {})}
    >
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Griffbild ${name}`}>
        {/* Sattel bzw. Lagenangabe */}
        {base === 1 ? (
          <rect x={xs(0)} y={Y0 - 3} width={DX * (STRINGS - 1)} height={3} className="cd-nut" />
        ) : (
          <text x={xs(STRINGS - 1) + 6} y={fy(1) + 3.5} className="cd-base">{base}</text>
        )}
        {Array.from({ length: FRETS + 1 }, (_, i) => (
          <line key={'f' + i} x1={xs(0)} x2={xs(STRINGS - 1)} y1={Y0 + i * DY} y2={Y0 + i * DY} className="cd-line" />
        ))}
        {Array.from({ length: STRINGS }, (_, i) => (
          <line key={'s' + i} x1={xs(i)} x2={xs(i)} y1={Y0} y2={Y0 + FRETS * DY} className="cd-line" />
        ))}
        {barreEl}
        {shape.frets.map((f, i) => {
          if (f < 0)
            return (
              <text key={i} x={xs(i)} y={Y0 - 8} textAnchor="middle" className="cd-mark">×</text>
            )
          if (f === 0)
            return <circle key={i} cx={xs(i)} cy={Y0 - 11} r={3.2} className="cd-open" />
          if (barre && f === barre) return null
          return <circle key={i} cx={xs(i)} cy={fy(rel(f))} r={4.6} className="cd-dot" />
        })}
      </svg>
      <span className="cd-name">{name}</span>
    </Tag>
  )
}
