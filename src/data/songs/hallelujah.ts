import type { Song } from '../../types'

const song: Song = {
  id: 'hallelujah',
  title: 'Hallelujah',
  artist: 'Leonard Cohen',
  difficulty: 'intermediate',
  type: 'chords',
  vocalRange: ['E3', 'A4'],
  chordsOnly: true,
  genre: ['Singer-Songwriter', 'Folk'],
  album: 'Various Positions',
  year: 1984,
  key: 'C',
  timeSignature: '6/8',
  tempo: 56,
  notes: 'Im 6/8-Takt: pro Takt ↓ ↓ ↑ ↓ ↓ ↑ oder ein gezupftes Arpeggio Bass – G – H – e – H – G. Schwierig ist der F-Barré und das E7 vor dem Am, das genau auf der Phrase sitzen muss.',
  source: `# 6/8 · ein Akkord pro Takt (zwei Zählzeiten-Gruppen à drei Achtel)
# Picking: Bass – G – H – e – H – G

{c: Intro}
[C] [Am] [C] [Am]

{c: Strophe}
[C] [Am] [C] [Am]
[F] [G] [C] [G]
[C] [F] [G] [Am] [F]
[G] [E7] [Am] [Am]

{c: Refrain}
[F] [F] [Am] [Am]
[F] [F] [C] [G] [C]

{c: Zwischenspiel}
[C] [Am] [C] [Am]

{c: Weitere Strophen}
# jede Strophe + Refrain wie oben

{c: Outro}
[F] [F] [Am] [Am]
[F] [F] [C] [G] [C]
# letzten Refrain langsamer werden lassen`,
}

export default song
