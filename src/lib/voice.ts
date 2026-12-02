// Stimmlagen und die Frage: In welcher Tonart passt ein Song zu meiner Stimme?
import type { Song } from '../types'
import { transposeKey } from './chords'

export type VoiceType = 'bass' | 'bariton' | 'tenor' | 'alt' | 'mezzo' | 'sopran'

export interface Voice {
  id: VoiceType
  label: string
  /** bequemer Bereich (nicht der absolute Umfang) */
  low: string
  high: string
  hint: string
}

export const VOICES: Voice[] = [
  { id: 'bass', label: 'Bass', low: 'E2', high: 'C4', hint: 'Tiefe Männerstimme' },
  { id: 'bariton', label: 'Bariton', low: 'A2', high: 'F4', hint: 'Mittlere Männerstimme – die häufigste' },
  { id: 'tenor', label: 'Tenor', low: 'C3', high: 'A4', hint: 'Hohe Männerstimme' },
  { id: 'alt', label: 'Alt', low: 'F3', high: 'D5', hint: 'Tiefe Frauenstimme' },
  { id: 'mezzo', label: 'Mezzosopran', low: 'A3', high: 'F5', hint: 'Mittlere Frauenstimme – die häufigste' },
  { id: 'sopran', label: 'Sopran', low: 'C4', high: 'A5', hint: 'Hohe Frauenstimme' },
]

const PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11, H: 11 }
const NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']

/** 'C4' → 60, 'F#3' → 54, 'Bb2' → 46 */
export function noteToMidi(note: string): number | null {
  const m = note.trim().match(/^([A-Ha-h])([#b]?)(-?\d)$/)
  if (!m) return null
  const pc = PC[m[1].toUpperCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0)
  return (Number(m[3]) + 1) * 12 + pc
}

export function midiToNote(midi: number): string {
  return NAMES[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1)
}

/** Bereich des Profils: eigener Bereich hat Vorrang vor der Stimmlage */
export function voiceRange(v: { voice?: VoiceType; voiceLow?: string; voiceHigh?: string }): [number, number] | null {
  const lo = v.voiceLow ? noteToMidi(v.voiceLow) : null
  const hi = v.voiceHigh ? noteToMidi(v.voiceHigh) : null
  if (lo != null && hi != null && hi > lo) return [lo, hi]
  const voice = VOICES.find((x) => x.id === v.voice)
  return voice ? [noteToMidi(voice.low)!, noteToMidi(voice.high)!] : null
}

export interface Fit {
  /** Halbtöne gegenüber der Originaltonart (−6 … +6) */
  transpose: number
  /** Oktave, in der gesungen wird (−12, 0, +12) – z. B. Männer eine Oktave unter notierten Melodien */
  octave: number
  /** passt vollständig in den bequemen Bereich */
  fits: boolean
  /** Halbtöne außerhalb des Bereichs (0, wenn es passt) */
  overflow: number
  /** gesungener Umfang nach Transposition */
  low: number
  high: number
}

/**
 * Sucht die kleinste Transposition (−6…+6, jeweils mit freier Oktave), damit der
 * Melodie-Umfang [lo, hi] in den Stimmbereich [vlo, vhi] passt. Passt nichts,
 * kommt der beste Kompromiss (geringster Überhang, mittig) zurück.
 */
export function fitRange(lo: number, hi: number, vlo: number, vhi: number): Fit {
  let best: Fit | null = null
  let bestScore = Infinity
  for (let t = -6; t <= 6; t++) {
    for (const o of [0, -12, 12]) {
      const l = lo + t + o
      const h = hi + t + o
      const overflow = Math.max(0, vlo - l) + Math.max(0, h - vhi)
      // Überhang zählt am meisten, dann kleine Transposition (ein Oktavwechsel „kostet“ so viel
      // wie 2,5 Halbtöne – Frauen sollen nicht unnötig eine Oktave tiefer singen), dann möglichst mittig
      const center = Math.abs((l + h) / 2 - (vlo + vhi) / 2)
      const score = overflow * 1000 + Math.abs(t) * 10 + (o ? 25 : 0) + center * 0.5
      if (score < bestScore) {
        bestScore = score
        best = { transpose: t, octave: o, fits: overflow === 0, overflow, low: l, high: h }
      }
    }
  }
  return best!
}

/** Klingender Melodie-Umfang eines Songs (vocalRange gilt für die notierte Tonart; Kapo klingt höher) */
export function songRange(song: Song): [number, number] | null {
  if (!song.vocalRange) return null
  const lo = noteToMidi(song.vocalRange[0])
  const hi = noteToMidi(song.vocalRange[1])
  if (lo == null || hi == null || hi < lo) return null
  const capo = song.type === 'chords' ? song.capo ?? 0 : 0
  return [lo + capo, hi + capo]
}

export function fitSong(song: Song, range: [number, number] | null): Fit | null {
  const r = songRange(song)
  if (!r || !range) return null
  return fitRange(r[0], r[1], range[0], range[1])
}

/** Tonart nach Transposition, z. B. 'G' + 2 → 'A' */
export function keyAfter(song: Song, transpose: number): string {
  if (!song.key) return ''
  const capo = song.type === 'chords' ? song.capo ?? 0 : 0
  return transposeKey(song.key, transpose + capo)
}

export const fmtSemis = (t: number) => (t > 0 ? `+${t}` : `${t}`)
