import type { Song } from '../../types'

const song: Song = {
  id: 'house-of-the-rising-sun-einfach',
  title: 'House of the Rising Sun',
  artist: 'Traditionell (USA)',
  difficulty: 'beginner',
  type: 'chords',
  genre: ['Folk', 'Soul & Blues'],
  album: 'Volksweise (USA)',
  vocalRange: ['E4', 'E5'],
  key: 'Am',
  timeSignature: '6/8',
  tempo: 76,
  group: 'house-of-the-rising-sun',
  version: 'Einfache Akkorde',
  notes: 'Einfacher Anschlag im 6/8-Takt: Ab – Ab – Auf, Ab – Ab – Auf pro Akkord. Statt F-Barré wird Fmaj7 gegriffen; schwierigster Wechsel ist D → Fmaj7.',
  source: `# Anschlag pro Akkord: 1 2 3 4 5 6 = Ab Ab Auf Ab Ab Auf
# Fmaj7 = F ohne Barré (Zeigefinger nur auf der H-Saite, e-Saite leer)

{c: Strophe 1}
There [Am]is a [C]house in [D]New Or[Fmaj7]leans
They [Am]call the [C]Rising [E]Sun,
And it's [Am]been the [C]ruin of [D]many a poor [Fmaj7]girl,
And [Am]me, oh [E]Lord, I'm [Am]one. [E]

{c: Strophe 2}
Go [Am]tell my [C]baby [D]sister [Fmaj7]
Never [Am]do like [C]I have [E]done,
To [Am]shun that [C]house in [D]New Or[Fmaj7]leans
They [Am]call the [E]Rising [Am]Sun. [E]

{c: Zwischenspiel}
[Am] [C] [D] [Fmaj7] [Am] [E] [Am] [E]

{c: Strophe 3 (wie Strophe 1)}
There [Am]is a [C]house in [D]New Or[Fmaj7]leans
They [Am]call the [C]Rising [E]Sun,
And it's [Am]been the [C]ruin of [D]many a poor [Fmaj7]girl,
And [Am]me, oh [E]Lord, I'm [Am]one.`,
}

export default song
