import type { Song } from '../../types'

const song: Song = {
  id: 'red-river-valley',
  title: 'Red River Valley',
  artist: 'Traditionell (Kanada/USA)',
  difficulty: 'beginner',
  type: 'chords',
  genre: ['Folk', 'Country'],
  album: 'Volksweise (Kanada/USA)',
  vocalRange: ['D4', 'D5'],
  key: 'G',
  timeSignature: '4/4',
  tempo: 96,
  notes: 'Country-Anschlag: Bass – Ab – Wechselbass – Ab Auf. G, C und D7 – auf den sauberen Wechsel C → D7 achten.',
  source: `# Anschlag pro Takt: Bass – Ab – Wechselbass – Ab Auf

{c: Strophe 1}
From this [G]valley they say you are going,
We will [G]miss your bright eyes and sweet [D7]smile,
For they [G]say you are taking the [C]sunshine
That has [D7]brightened our pathway a [G]while.

{soc}
Come and [G]sit by my side if you love me,
Do not [G]hasten to bid me a[D7]dieu,
But re[G]member the Red River [C]Valley,
And the [D7]one who has loved you so [G]true.
{eoc}

{c: Strophe 2}
Won't you [G]think of the valley you're leaving?
Oh how [G]lonely, how sad it will [D7]be.
Oh, think [G]of the fond heart you're [C]breaking,
And the [D7]grief you are causing to [G]me.

{soc}
Come and [G]sit by my side if you love me,
Do not [G]hasten to bid me a[D7]dieu,
But re[G]member the Red River [C]Valley,
And the [D7]one who has loved you so [G]true.
{eoc}`,
}

export default song
