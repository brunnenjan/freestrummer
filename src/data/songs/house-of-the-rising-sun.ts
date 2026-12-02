import type { Song } from '../../types'

const song: Song = {
  id: 'house-of-the-rising-sun',
  title: 'House of the Rising Sun',
  artist: 'Traditionell (USA)',
  difficulty: 'intermediate',
  type: 'chords',
  genre: ['Folk', 'Soul & Blues'],
  album: 'Volksweise (USA)',
  vocalRange: ['E4', 'E5'],
  key: 'Am',
  timeSignature: '6/8',
  tempo: 112,
  group: 'house-of-the-rising-sun',
  version: 'Akkorde & Arpeggio',
  notes: 'Arpeggio im 6/8-Takt: Bass – G – H – e – H – G pro Akkord. Die Herausforderung ist der schnelle Wechsel zum F-Barré.',
  source: `# Picking pro Akkord: Bass – G – H – e – H – G

{c: Strophe 1}
There [Am]is a [C]house in [D]New Or[F]leans
They [Am]call the [C]Rising [E]Sun, [E7]
And it's [Am]been the [C]ruin of [D]many a poor [F]girl,
And [Am]me, oh [E]Lord, I'm [Am]one. [E]

{c: Strophe 2}
Go [Am]tell my [C]baby [D]sister [F]
Never [Am]do like [C]I have [E]done, [E7]
To [Am]shun that [C]house in [D]New Or[F]leans
They [Am]call the [E]Rising [Am]Sun. [E]

{c: Zwischenspiel}
[Am] [C] [D] [F] [Am] [E] [Am] [E]

{c: Strophe 3 (wie Strophe 1)}
There [Am]is a [C]house in [D]New Or[F]leans
They [Am]call the [C]Rising [E]Sun, [E7]
And it's [Am]been the [C]ruin of [D]many a poor [F]girl,
And [Am]me, oh [E]Lord, I'm [Am]one.`,
}

export default song
