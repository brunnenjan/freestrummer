import type { Song } from '../../types'

const song: Song = {
  id: 'creep',
  title: 'Creep',
  artist: 'Radiohead',
  difficulty: 'intermediate',
  type: 'chords',
  vocalRange: ['B2', 'B4'],
  chordsOnly: true,
  genre: ['Rock', 'Indie'],
  album: 'Pablo Honey',
  year: 1993,
  key: 'G',
  timeSignature: '4/4',
  tempo: 92,
  notes: 'Der ganze Song besteht aus der Schleife G – B – C – Cm, je ein Takt; Strophen gezupft oder leise, Refrain mit vollem ↓ ↓ ↑ ↑ ↓ ↑. Die Herausforderung sind die Barrégriffe B (2. Bund) und Cm (3. Bund) sowie der Wechsel von C nach Cm.',
  source: `# Ein Akkord pro Takt – Schleife über den ganzen Song
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [B] [C] [Cm]

{c: Strophe}
[G] [B] [C] [Cm]
# 2× spielen, leise

{c: Refrain}
[G] [B] [C] [Cm]
# 2× spielen, laut und verzerrt

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[G] [B] [C] [Cm]
# 2× spielen, sehr kraftvoll

{c: Outro}
[G] [B] [C] [Cm]
# leise, auf [G] enden`,
}

export default song
