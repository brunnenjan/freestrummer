import type { Song } from '../../types'

const song: Song = {
  id: 'scarborough-fair',
  title: 'Scarborough Fair',
  artist: 'Traditionell (England)',
  difficulty: 'intermediate',
  type: 'chords',
  genre: ['Folk'],
  album: 'Volksweise (England)',
  vocalRange: ['G4', 'A5'],
  key: 'Am',
  timeSignature: '3/4',
  tempo: 88,
  notes: 'Dorische Ballade: Das D-Dur in a-Moll gibt den typischen Klang. Arpeggio Bass – G – H – e – H – G, eher langsam.',
  source: `{c: Strophe 1}
[Am]Are you going to [G]Scarborough [Am]Fair?
[C]Parsley, [Am]sage, [C]rosemary [D]and [Am]thyme;
Re[Am]member [C]me to one who lives [G]there, [D]
[Am]She once was a [G]true love of [Am]mine.

{c: Strophe 2}
[Am]Tell her to make me a [G]cambric [Am]shirt,
[C]Parsley, [Am]sage, [C]rosemary [D]and [Am]thyme;
With[Am]out no [C]seams nor needle[G]work, [D]
[Am]Then she'll be a [G]true love of [Am]mine.

{c: Strophe 3}
[Am]Tell her to find me an [G]acre of [Am]land,
[C]Parsley, [Am]sage, [C]rosemary [D]and [Am]thyme;
Be[Am]tween the [C]salt water and the sea [G]strand, [D]
[Am]Then she'll be a [G]true love of [Am]mine.`,
}

export default song
