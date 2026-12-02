import type { Song } from '../../types'

const song: Song = {
  id: 'have-you-ever-seen-the-rain',
  title: 'Have You Ever Seen the Rain',
  artist: 'Creedence Clearwater Revival (Text/Musik: John Fogerty)',
  difficulty: 'beginner',
  type: 'chords',
  chordsOnly: true,
  genre: ['Rock', 'Country'],
  album: 'Pendulum',
  year: 1970,
  key: 'C',
  timeSignature: '4/4',
  tempo: 116,
  notes: 'Gerader Achtel-Anschlag ↓ ↓ ↑ ↑ ↓ ↑, in den Strophen bleibt C lange liegen. Knifflig ist der absteigende Bass im Refrain (C – C/B – Am – Am/G) und der F-Barré, ersatzweise Fmaj7.',
  source: `# Ein Akkord pro Takt, wo zwei stehen: je zwei Schläge
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[Am] [F] [C] [G]
[C] [C]

{c: Strophe}
[C] [C] [C] [C]
[G] [G] [C] [C]
[C] [C] [C] [C]
[G] [G] [C] [C]

{c: Refrain}
[F] [G] [C] [C/B] [Am] [Am/G]
[F] [G] [C] [C]
# 2× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Outro}
[F] [G] [C] [C/B] [Am] [Am/G]
[F] [G] [C]`,
}

export default song
