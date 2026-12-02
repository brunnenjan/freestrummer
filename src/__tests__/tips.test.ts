import { describe, expect, it } from 'vitest'
import { isHardChord, songTips } from '../lib/tips'
import type { Song } from '../types'

const song = { id: 'x', title: 'x', artist: 'x', difficulty: 'beginner', type: 'chords', tempo: 100, source: '' } as Song

describe('Einsteiger-Tipps', () => {
  it('erkennt Barré-Griffe', () => {
    expect(isHardChord('F')).toBe(true)
    expect(isHardChord('Bm')).toBe(true)
    expect(isHardChord('G')).toBe(false)
  })
  it('gibt Tipps zu schweren Griffen, Wechseln und Tempo', () => {
    const tips = songTips(song, ['C', 'F', 'G'], { known: ['C', 'G'] }).map((t) => t.text).join(' ')
    expect(tips).toContain('Neu für dich: F')
    expect(tips).toContain('Schwierigere Griffe: F')
    expect(tips).toContain('C ↔ F')
    expect(tips).toContain('65 BPM')
  })
})
