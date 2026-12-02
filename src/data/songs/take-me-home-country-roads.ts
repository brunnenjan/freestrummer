import type { Song } from '../../types'

const song: Song = {
  id: 'take-me-home-country-roads',
  title: 'Take Me Home, Country Roads',
  artist: 'John Denver (Text/Musik: Bill Danoff, Taffy Nivert, John Denver)',
  difficulty: 'beginner',
  type: 'chords',
  vocalRange: ['B2', 'E4'],
  chordsOnly: true,
  genre: ['Country', 'Folk'],
  album: 'Poems, Prayers & Promises',
  year: 1971,
  key: 'G',
  capo: 2,
  timeSignature: '4/4',
  tempo: 82,
  notes: 'Mit Kapo im 2. Bund und G-Griffen klingt es in der Originaltonart A. Country-Anschlag mit Wechselbass (Bass – ↓ ↑ – Wechselbass – ↓ ↑); schwierig ist nur der F-Akkord in der Bridge, ersatzweise Fmaj7.',
  source: `# Kapo 2 · ein Akkord pro Takt
# Anschlag: Bass ↓ ↑ Wechselbass ↓ ↑

{c: Intro}
[G] [G]

{c: Strophe}
[G] [Em] [D] [C] [G]
[G] [Em] [D] [C] [G]

{c: Refrain}
[G] [D] [Em] [C]
[G] [D] [C] [G]

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[Em] [D] [G]
[C] [G] [D]
[Em] [F] [C] [G]
[D] [D7]

{c: Refrain}
[G] [D] [Em] [C]
[G] [D] [C] [G]
# 2× spielen

{c: Outro}
[D] [G]
[D] [G]`,
}

export default song
