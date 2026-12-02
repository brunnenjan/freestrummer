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
export function parseChordSheet(source: string, transpose = 0): SheetLine[] {
  const out: SheetLine[] = []
  let chorus = false
  for (const raw of source.replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.replace(/\s+$/, '')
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
    out.push({ kind: 'lyrics', segments: splitSegments(line, transpose), chorus })
  }
  return out
}

function splitSegments(line: string, transpose: number): Segment[] {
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
    chord = transposeChord(m[1].trim(), transpose)
    last = re.lastIndex
  }
  const rest = line.slice(last)
  if (rest || chord !== undefined) push(rest, chord)
  return parts
}

/** Alle Akkorde eines Akkordblatts (bereits transponiert) */
export function chordsInSheet(source: string, transpose = 0): string[] {
  const out: string[] = []
  const re = /\[([^\]]+)\]/g
  let m: RegExpExecArray | null
  while ((m = re.exec(source))) {
    const c = transposeChord(m[1].trim(), transpose)
    if (isChord(c)) out.push(c)
  }
  return [...new Set(out)]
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
    if (tokens.length && tokens.every(isChord)) out.push(...tokens)
  }
  return [...new Set(out)]
}
