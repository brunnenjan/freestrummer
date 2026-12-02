import { describe, expect, it } from 'vitest'
import { fitRange, fitSong, midiToNote, noteToMidi, voiceRange } from '../lib/voice'
import type { Song } from '../types'

describe('Stimm-Logik', () => {
  it('rechnet Notennamen in MIDI und zurück', () => {
    expect(noteToMidi('C4')).toBe(60)
    expect(noteToMidi('A4')).toBe(69)
    expect(noteToMidi('F#3')).toBe(54)
    expect(noteToMidi('Bb2')).toBe(46)
    expect(noteToMidi('quatsch')).toBeNull()
    expect(midiToNote(61)).toBe('C#4')
  })

  it('lässt passende Melodien unverändert', () => {
    // D4–D5 im Sopran (C4–A5)
    const f = fitRange(62, 74, 60, 81)
    expect(f).toMatchObject({ transpose: 0, octave: 0, fits: true })
  })

  it('setzt Männerstimmen eine Oktave tiefer', () => {
    // D4–D5 im Bariton (A2–F4) → eine Oktave tiefer, D3–D4
    const f = fitRange(62, 74, 45, 65)
    expect(f.fits).toBe(true)
    expect(f.octave).toBe(-12)
    expect(f.transpose).toBe(0)
  })

  it('transponiert so wenig wie möglich', () => {
    // D4–D5 in einem engen Bereich C4–C5: 2 Halbtöne zu hoch → −2
    const f = fitRange(62, 74, 60, 72)
    expect(f.fits).toBe(true)
    expect(f.transpose).toBe(-2)
  })

  it('wechselt die Oktave nur, wenn es sich lohnt', () => {
    // E4–E5 in Alt (F3–D5): lieber −2 als +1 eine Oktave tiefer
    expect(fitRange(64, 76, 53, 74)).toMatchObject({ transpose: -2, octave: 0, fits: true })
    // A4–A5 im Tenor (C3–A4): eine Oktave tiefer ohne Transponieren
    expect(fitRange(69, 81, 48, 69)).toMatchObject({ transpose: 0, octave: -12, fits: true })
  })

  it('meldet zu großen Umfang als Kompromiss', () => {
    const f = fitRange(55, 81, 60, 72)
    expect(f.fits).toBe(false)
    expect(f.overflow).toBeGreaterThan(0)
  })

  it('bevorzugt den eigenen Bereich und berücksichtigt den Kapo', () => {
    expect(voiceRange({ voice: 'tenor', voiceLow: 'A2', voiceHigh: 'E4' })).toEqual([45, 64])
    expect(voiceRange({ voice: 'tenor' })).toEqual([48, 69])
    expect(voiceRange({})).toBeNull()
    const song = { id: 'x', title: 'x', artist: 'x', difficulty: 'beginner', type: 'chords', capo: 2, vocalRange: ['C4', 'C5'], source: '' } as Song
    // klingt D4–D5; Sopran C4–A5 → passt ohne Transponieren
    expect(fitSong(song, [60, 81])).toMatchObject({ transpose: 0, fits: true, low: 62, high: 74 })
  })
})
