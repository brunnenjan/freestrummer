import { Fragment, useMemo, useRef, type MouseEvent } from 'react'
import type { Song } from '../types'
import { parseChordSheet, isTabLine } from '../lib/parse'
import { isChord } from '../lib/chords'
import { findSystems } from '../lib/tabPlayer'
import type { TabPlayer } from '../lib/useTabPlayer'

interface Props {
  song: Pick<Song, 'type' | 'source'>
  transpose?: number
  mapChord?: (chord: string) => string
  player?: TabPlayer
  onChordClick?: (chord: string, el: HTMLElement) => void
}

export function SongContent({ song, transpose = 0, mapChord, player, onChordClick }: Props) {
  if (song.type === 'tab') return <TabView source={song.source} player={player} />
  return <ChordSheet source={song.source} transpose={transpose} mapChord={mapChord} onChordClick={onChordClick} />
}

function ChordSheet({
  source,
  transpose,
  mapChord,
  onChordClick,
}: {
  source: string
  transpose: number
  mapChord?: (c: string) => string
  onChordClick?: (c: string, el: HTMLElement) => void
}) {
  const lines = useMemo(() => parseChordSheet(source, transpose, mapChord), [source, transpose, mapChord])
  return (
    <div className="sheet">
      {lines.map((line, i) => {
        switch (line.kind) {
          case 'empty':
            return <div key={i} className="sheet-gap" />
          case 'section':
            return line.label ? (
              <div key={i} className="sheet-section">{line.label}</div>
            ) : null
          case 'comment':
            return (
              <div key={i} className={'sheet-comment' + (line.chorus ? ' chorus' : '')}>{line.text}</div>
            )
          case 'lyrics': {
            const hasChords = line.segments.some((s) => s.chord)
            const hasText = line.segments.some((s) => s.text.trim())
            return (
              <div
                key={i}
                className={'sheet-line' + (line.chorus ? ' chorus' : '') + (hasChords ? ' has-chords' : '') + (hasText ? '' : ' chords-only')}
              >
                {line.segments.map((seg, j) => (
                  <span key={j} className="seg">
                    {hasChords &&
                      (seg.chord && onChordClick ? (
                        <button type="button" className="chord" onClick={(e) => onChordClick(seg.chord!, e.currentTarget)} title={`${seg.chord}: Griffbild & Klang`}>
                          {seg.chord}
                        </button>
                      ) : (
                        <span className="chord">{seg.chord ?? '\u00a0'}</span>
                      ))}
                    <span className="lyric">{seg.text || ' '}</span>
                  </span>
                ))}
              </div>
            )
          }
        }
      })}
    </div>
  )
}

function lineClass(line: string) {
  const t = line.trim()
  if (isTabLine(line)) return 'tab-line'
  if (/^\[.*\]$/.test(t)) return 'tab-section'
  if (t && t.split(/\s+/).every(isChord)) return 'tab-chords'
  return ''
}

function TabView({ source, player }: { source: string; player?: TabPlayer }) {
  const lines = useMemo(() => source.replace(/\r\n?/g, '\n').split('\n'), [source])
  const systems = useMemo(() => findSystems(lines), [lines])
  const measure = useRef<HTMLSpanElement>(null)

  const onSystemClick = (e: MouseEvent<HTMLDivElement>, index: number) => {
    if (!player || !measure.current) return
    const ch = measure.current.getBoundingClientRect().width / 10
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left
    player.seek(index, Math.max(0, Math.floor(x / ch)))
  }

  const out: JSX.Element[] = []
  for (let i = 0; i < lines.length; i++) {
    const si = systems.findIndex((s) => s.startLine === i)
    if (si >= 0) {
      const sys = systems[si]
      const active = player && player.system === si
      out.push(
        <div
          key={'s' + i}
          className={'tab-system' + (active ? ' active' : '') + (player ? ' seekable' : '')}
          data-system={si}
          onClick={(e) => onSystemClick(e, si)}
          title={player ? 'Klicken, um hier zu starten' : undefined}
        >
          {active && <div className="tab-cursor" ref={player.cursorRef} />}
          {sys.lines.map((l, k) => (
            <span key={k} className="tab-line">{l + '\n'}</span>
          ))}
        </div>,
      )
      i += sys.lines.length - 1
      continue
    }
    out.push(
      <Fragment key={i}>
        <span className={lineClass(lines[i])}>{lines[i]}</span>
        {'\n'}
      </Fragment>,
    )
  }

  return (
    <div className="tab">
      <span className="tab-measure" ref={measure} aria-hidden>0000000000</span>
      {out}
    </div>
  )
}
