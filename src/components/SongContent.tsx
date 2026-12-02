import { Fragment, useMemo } from 'react'
import type { Song } from '../types'
import { parseChordSheet, isTabLine } from '../lib/parse'
import { isChord } from '../lib/chords'

export function SongContent({ song, transpose = 0 }: { song: Pick<Song, 'type' | 'source'>; transpose?: number }) {
  if (song.type === 'tab') return <TabView source={song.source} />
  return <ChordSheet source={song.source} transpose={transpose} />
}

function ChordSheet({ source, transpose }: { source: string; transpose: number }) {
  const lines = useMemo(() => parseChordSheet(source, transpose), [source, transpose])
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
                    {hasChords && <span className="chord">{seg.chord ?? ' '}</span>}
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

function TabView({ source }: { source: string }) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n')
  return (
    <pre className="tab">
      {lines.map((line, i) => {
        let cls = ''
        const t = line.trim()
        if (isTabLine(line)) cls = 'tab-line'
        else if (/^\[.*\]$/.test(t)) cls = 'tab-section'
        else if (t && t.split(/\s+/).every(isChord)) cls = 'tab-chords'
        return (
          <Fragment key={i}>
            <span className={cls}>{line}</span>
            {'\n'}
          </Fragment>
        )
      })}
    </pre>
  )
}
