// Parser für Akkordblätter (ChordPro-light) und Tabs.
import { isChord, transposeChord } from './chords'

export interface Segment {
  chord?: string
  text: string
}

export type SheetLine =
  | { kind: 'section'; label: string }
  | { kind: 'empty' }
  | { kind: 'lyrics'; segments: Segment[]; chorus: boolean }
  | { kind: 'comment'; text: string; chorus: boolean }

const DIRECTIVE = /^\{\s*([a-z_]+)\s*(?::\s*(.*?))?\s*\}$/i

/**
 * Format:
 *   {c: Strophe 1}         → Abschnittsüberschrift
 *   {soc} … {eoc}          → Refrain (wird hervorgehoben)
 *   [G]Amazing [C]grace    → Akkorde über dem Text
 *   # Kommentar            → kleiner Hinweis
 */
export function parseChordSheet(source: string, transpose = 0, map?: (chord: string) => string): SheetLine[] {
  const out: SheetLine[] = []
  let chorus = false
  const lines = source.replace(/\r\n?/g, '\n').split('\n')
  const fix = (c: string) => (map ? map(transposeChord(c, transpose)) : transposeChord(c, transpose))
  for (let li = 0; li < lines.length; li++) {
    const line = lines[li].replace(/\s+$/, '')
    const trimmed = line.trim()
    if (!trimmed) {
      out.push({ kind: 'empty' })
      continue
    }
    const d = trimmed.match(DIRECTIVE)
    if (d) {
      const name = d[1].toLowerCase()
      const value = d[2] ?? ''
      if (name === 'soc' || name === 'start_of_chorus') {
        chorus = true
        out.push({ kind: 'section', label: value || 'Refrain' })
      } else if (name === 'eoc' || name === 'end_of_chorus') {
        chorus = false
      } else if (['c', 'comment', 'ci', 'comment_italic', 'section'].includes(name)) {
        out.push({ kind: 'section', label: value })
      }
      // andere Direktiven (title, artist …) werden ignoriert
      continue
    }
    if (trimmed.startsWith('#')) {
      out.push({ kind: 'comment', text: trimmed.replace(/^#\s?/, ''), chorus })
      continue
    }
    // Format "Akkorde über dem Text" (wie auf vielen Webseiten): Akkordzeile + Textzeile
    if (isChordLine(line)) {
      const next = lines[li + 1]?.replace(/\s+$/, '') ?? ''
      const nextIsLyric =
        next.trim() && !isChordLine(next) && !DIRECTIVE.test(next.trim()) && !next.trim().startsWith('#') && !next.includes('[') && !isTabLine(next)
      out.push({ kind: 'lyrics', segments: mergeChordLine(line, nextIsLyric ? next : '', fix), chorus })
      if (nextIsLyric) li++
      continue
    }
    out.push({ kind: 'lyrics', segments: splitSegments(line, fix), chorus })
  }
  return out
}

/** Zeile besteht nur aus Akkordnamen (ohne eckige Klammern) */
export function isChordLine(line: string): boolean {
  if (line.includes('[') || isTabLine(line)) return false
  const tokens = line.trim().split(/\s+/).filter((t) => t && t !== '|')
  return tokens.length > 0 && tokens.every(isChord)
}

function mergeChordLine(chordLine: string, lyric: string, fix: (c: string) => string): Segment[] {
  const chords: { pos: number; name: string }[] = []
  const re = /\S+/g
  let m: RegExpExecArray | null
  while ((m = re.exec(chordLine))) if (m[0] !== '|') chords.push({ pos: m.index, name: m[0] })
  if (!lyric) return chords.map((c) => ({ chord: fix(c.name), text: '' }))
  const width = Math.max(lyric.length, chords[chords.length - 1].pos + 1)
  const text = lyric.padEnd(width, ' ')
  const parts: Segment[] = []
  const words = (t: string, chord?: string) => {
    const ws = t.match(/\S+\s*|\s+/g) ?? ['']
    ws.forEach((w, i) => parts.push({ chord: i === 0 ? chord : undefined, text: w }))
  }
  if (chords[0].pos > 0) words(text.slice(0, chords[0].pos))
  chords.forEach((c, i) => words(text.slice(c.pos, chords[i + 1]?.pos ?? width).replace(/\s+$/, ' '), fix(c.name)))
  return parts
}

function splitSegments(line: string, fix: (c: string) => string): Segment[] {
  const parts: Segment[] = []
  const re = /\[([^\]]+)\]/g
  let last = 0
  let chord: string | undefined
  let m: RegExpExecArray | null
  const push = (text: string, c?: string) => {
    // Text in Wörter teilen, damit lange Zeilen auf dem Handy umbrechen können
    const words = text.match(/\S+\s*|\s+/g) ?? ['']
    words.forEach((w, i) => parts.push({ chord: i === 0 ? c : undefined, text: w }))
  }
  while ((m = re.exec(line))) {
    const before = line.slice(last, m.index)
    if (before || chord !== undefined) push(before, chord)
    chord = fix(m[1].trim())
    last = re.lastIndex
  }
  const rest = line.slice(last)
  if (rest || chord !== undefined) push(rest, chord)
  return parts
}

/** Alle Akkorde eines Akkordblatts (bereits transponiert / umgerechnet) */
export function chordsInSheet(source: string, transpose = 0, map?: (chord: string) => string): string[] {
  const out: string[] = []
  for (const line of parseChordSheet(source, transpose, map)) {
    if (line.kind !== 'lyrics') continue
    for (const seg of line.segments) if (seg.chord && isChord(seg.chord)) out.push(seg.chord)
  }
  return [...new Set(out)]
}

/** Akkorde eines Songs, unabhängig vom Typ */
export function chordsOfSong(song: { type: 'chords' | 'tab'; source: string }): string[] {
  return song.type === 'chords' ? chordsInSheet(song.source) : chordsInTab(song.source)
}

const TAB_LINE = /^\s*[eBGDAEbgdah]?\s*\|/

export function isTabLine(line: string): boolean {
  return TAB_LINE.test(line) && /[-|]{3,}/.test(line)
}

/** Akkorde aus Zeilen eines Tabs, die nur aus Akkordnamen bestehen */
export function chordsInTab(source: string): string[] {
  const out: string[] = []
  for (const line of source.split('\n')) {
    if (isTabLine(line)) continue
    const tokens = line.trim().split(/\s+/).filter(Boolean)
    if (tokens.length && tokens.every(isChord) && !/^\s*\[/.test(line)) out.push(...tokens)
  }
  return [...new Set(out)]
}
