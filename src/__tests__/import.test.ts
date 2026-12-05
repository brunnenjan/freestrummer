import { describe, expect, it } from 'vitest'
import { buildImportedSong, findLibraryMatch, parsePastedSheet } from '../lib/importSheet'
import { parseChordSheet } from '../lib/parse'
import type { Song } from '../types'

// Erfundener Beispieltext im Stil einer Tab-Seite
const PASTE = `Mein Testlied Chords by Die Beispiele
Difficulty: novice
Tuning: E A D G B E
Capo: 2nd fret

[Intro]
G   D   Em   C

[Verse 1]
G              D
Hier steht eine Zeile
Em             C
und noch eine dazu

[Chorus]
C         G
Refrain singen wir
Page 1/2
`

describe('Schnell-Import', () => {
  it('erkennt Kopf, Kapo und Abschnitte', () => {
    const p = parsePastedSheet(PASTE)
    expect(p.title).toBe('Mein Testlied')
    expect(p.artist).toBe('Die Beispiele')
    expect(p.capo).toBe(2)
    expect(p.tuning).toBeUndefined()
    expect(p.key).toBe('G')
    expect(p.type).toBe('chords')
    expect(p.source).toContain('{c: Intro}')
    expect(p.source).toContain('{c: Strophe 1}')
    expect(p.source).toContain('{c: Refrain}')
    expect(p.source).not.toMatch(/Difficulty|Page 1/)
  })

  it('liefert ein Blatt, das der Parser mit Akkorden über dem Text versteht', () => {
    const lines = parseChordSheet(parsePastedSheet(PASTE).source)
    const lyric = lines.find((l) => l.kind === 'lyrics' && l.segments.some((s) => s.text.includes('Hier')))
    expect(lyric && lyric.kind === 'lyrics' && lyric.segments[0].chord).toBe('G')
  })

  it('liest ChordPro-Direktiven', () => {
    const p = parsePastedSheet('{title: Lied}\n{artist: Jemand}\n{key: Am}\n{capo: 3}\n[Am]Text [G]hier')
    expect(p).toMatchObject({ title: 'Lied', artist: 'Jemand', key: 'Am', capo: 3 })
    expect(p.source).toBe('[Am]Text [G]hier')
  })

  it('hängt sich an den Bibliothek-Song und rechnet den Stimmumfang um', () => {
    const lib = { id: 'x', title: 'Mein Testlied', artist: 'Die Beispiele', difficulty: 'beginner', type: 'chords', key: 'Em', capo: 2,
      chordsOnly: true, genre: ['Pop'], vocalRange: ['B2', 'D4'], source: '' } as Song
    const p = parsePastedSheet(PASTE)
    const base = findLibraryMatch([lib], p.title, p.artist)
    expect(base?.id).toBe('x')
    // eingefügt: G-Griffe mit Kapo 2 (klingt A) statt Em-Griffe mit Kapo 2 (klingt F#m) → +3 Halbtöne
    const s = buildImportedSong(p, base)
    expect(s).toMatchObject({ group: 'x', version: 'Mit Text', genre: ['Pop'], capo: 2, key: 'G' })
    expect(s.vocalRange).toEqual(['D3', 'F4'])
  })
})
