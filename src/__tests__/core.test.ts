import { describe, expect, it } from 'vitest'
import { bestCapo, canonical, shapeFor, simplifyChord, transposeChord } from '../lib/chords'
import { chordsInSheet, parseChordSheet } from '../lib/parse'
import { parseTab } from '../lib/tabPlayer'
import { missingChords, recommend } from '../lib/recommend'
import type { Song } from '../types'

describe('Akkorde', () => {
  it('transponiert inkl. Basston und Suffix', () => {
    expect(transposeChord('Am7', 2)).toBe('Bm7')
    expect(transposeChord('A/C#', 1)).toBe('Bb/D')
    expect(transposeChord('F#m', -1)).toBe('Fm')
  })
  it('vereinfacht und normalisiert', () => {
    expect(simplifyChord('Cmaj7')).toBe('C')
    expect(simplifyChord('Am7')).toBe('Am')
    expect(simplifyChord('E7b9')).toBe('E7')
    expect(simplifyChord('Bm7b5')).toBe('Bm')
    expect(canonical('H7')).toBe('B7')
    expect(canonical('A#m')).toBe('Bbm')
    expect(canonical('D/F#')).toBe('D')
  })
  it('findet Griffe auch für Barré-Akkorde', () => {
    expect(shapeFor('C')?.frets).toEqual([-1, 3, 2, 0, 1, 0])
    expect(shapeFor('F#m')?.barre).toBe(2)
    expect(shapeFor('Xyz')).toBeNull()
  })
  it('schlägt Kapo für schwere Tonarten vor', () => {
    // Bb-Dur-Kadenz klingt mit Kapo 1 als A-Griffe? → offene Griffe mit Kapo 3 (G-Griffe)
    const r = bestCapo(['Bb', 'Eb', 'F', 'Gm'])
    expect(r.capo).toBeGreaterThan(0)
    expect(r.easy).toBeGreaterThan(0.7)
    expect(bestCapo(['G', 'C', 'D']).capo).toBe(0)
  })
})

describe('Parser', () => {
  it('liest ChordPro-Akkorde', () => {
    const lines = parseChordSheet('[G]Amazing [C]grace')
    expect(lines[0].kind).toBe('lyrics')
    expect(chordsInSheet('[G]Amazing [C]grace', 2)).toEqual(['A', 'D'])
  })
  it('erkennt Akkordzeile über Textzeile', () => {
    const src = 'Am       C\nThere is a house\n'
    const lines = parseChordSheet(src)
    const lyric = lines.find((l) => l.kind === 'lyrics')
    expect(lyric && lyric.kind === 'lyrics' && lyric.segments.filter((s) => s.chord).map((s) => s.chord)).toEqual(['Am', 'C'])
    expect(chordsInSheet(src, 0)).toEqual(['Am', 'C'])
  })
  it('hält normale Textzeilen nicht für Akkorde', () => {
    expect(chordsInSheet('Am Abend singen wir')).toEqual([])
  })
})

describe('Tab-Player', () => {
  const tab = [
    'e|-0---1-|-3-----|',
    'B|-------|-------|',
    'G|-------|-------|',
    'D|-------|-------|',
    'A|-------|-------|',
    'E|-0-----|-------|',
  ].join('\n')
  it('verteilt Noten zeitlich auf Takte', () => {
    const p = parseTab(tab, '4/4')
    expect(p.systems).toHaveLength(1)
    expect(p.totalBeats).toBe(8)
    const expected = [4 / 7, 20 / 7, 4 + 4 / 7]
    p.events.forEach((e, i) => expect(e.t).toBeCloseTo(expected[i], 6))
    expect(p.events).toHaveLength(3)
    expect(p.events[0].notes).toEqual(expect.arrayContaining([{ string: 0, fret: 0 }, { string: 5, fret: 0 }]))
  })
})

describe('Empfehlungen', () => {
  const song = (id: string, difficulty: Song['difficulty'], source: string): Song => ({
    id, title: id, artist: 'Traditionell', difficulty, type: 'chords', source,
  })
  const all = [
    song('leicht', 'beginner', '[G]a [C]b [D]c'),
    song('neu', 'beginner', '[G]a [Bm]b'),
    song('schwer', 'advanced', '[G]a [C]b'),
  ]
  const profile = { onboarded: true, level: 'beginner' as const, knownChords: ['G', 'C', 'D'], types: ['chords' as const, 'tab' as const], leftHanded: false }
  it('sortiert in die richtigen Gruppen', () => {
    const r = recommend(all, profile, { status: {}, views: {} }, [])
    expect(r.playNow.map((x) => x.song.id)).toEqual(['leicht'])
    expect(r.oneNewChord.map((x) => x.song.id)).toEqual(['neu'])
    expect(r.unlockChords[0].chord).toBe('Bm')
  })
  it('zählt vereinfachte Akkorde als bekannt', () => {
    expect(missingChords(song('x', 'beginner', '[Gmaj7]a [Cadd9]b'), new Set(['G', 'C']))).toEqual([])
  })
})
