import type { Song } from '../../types'

const song: Song = {
  id: 'oh-susanna',
  title: 'Oh! Susanna',
  artist: 'Stephen Foster (1848)',
  difficulty: 'beginner',
  type: 'chords',
  genre: ['Folk', 'Country'],
  album: 'Notenausgabe Stephen Foster (1848)',
  year: 1848,
  vocalRange: ['C4', 'A4'],
  key: 'C',
  timeSignature: '2/4',
  tempo: 120,
  notes: 'Fröhlicher Wechselschlag: Bass – Schlag – Bass – Schlag. Nur C, F und G7.',
  source: `{c: Strophe 1}
I [C]come from Alabama with my [G7]banjo on my knee,
I'm [C]going to Louisiana, my [G7]true love for to [C]see.
It rained all night the day I left, the [G7]weather it was dry,
The [C]sun so hot I froze to death; Su[G7]sanna, don't you [C]cry.

{soc}
[F]Oh, Su[F]sanna, [C]oh, don't you cry for [G7]me,
For I [C]come from Alabama with my [G7]banjo on my [C]knee.
{eoc}

{c: Strophe 2}
I [C]had a dream the other night when [G7]everything was still;
I [C]thought I saw Susanna a-[G7]coming down the [C]hill.
The buckwheat cake was in her mouth, the [G7]tear was in her eye;
Says [C]I, I'm coming from the south, Su[G7]sanna, don't you [C]cry.

{soc}
[F]Oh, Su[F]sanna, [C]oh, don't you cry for [G7]me,
For I [C]come from Alabama with my [G7]banjo on my [C]knee.
{eoc}`,
}

export default song
