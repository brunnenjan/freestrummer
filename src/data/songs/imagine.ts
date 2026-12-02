import type { Song } from '../../types'

const song: Song = {
  id: 'imagine',
  title: 'Imagine',
  artist: 'John Lennon',
  difficulty: 'beginner',
  type: 'chords',
  vocalRange: ['C3', 'E4'],
  chordsOnly: true,
  genre: ['Pop', 'Singer-Songwriter'],
  album: 'Imagine',
  year: 1971,
  key: 'C',
  timeSignature: '4/4',
  tempo: 75,
  notes: 'Ruhige Viertel ↓ ↓ ↓ ↓ oder ein Klavier-ähnliches Picking; C und Cmaj7 teilen sich je einen halben Takt. Knifflig ist der F-Griff (Fmaj7 geht auch) und das E7 im Refrain.',
  source: `# Anschlag: ruhige Viertel ↓ ↓ ↓ ↓

{c: Intro}
[C] [Cmaj7] [F]
[C] [Cmaj7] [F]

{c: Strophe}
[C] [Cmaj7] [F]
[C] [Cmaj7] [F]
[C] [Cmaj7] [F]
[C] [Cmaj7] [F]

{c: Pre-Chorus}
[F] [Am] [Dm] [F]
[G] [G] [G7]

{c: Refrain}
[F] [G] [C] [E7]
[F] [G] [C] [E7]
[F] [G] [C] [E7]
[F] [G] [C]

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Strophe 3 / Pre-Chorus / Refrain}
# wie oben, letzter Refrain endet auf [C]`,
}

export default song
