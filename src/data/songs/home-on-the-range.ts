import type { Song } from '../../types'

const song: Song = {
  id: 'home-on-the-range',
  title: 'Home on the Range',
  artist: 'Brewster M. Higley (Text) · Daniel E. Kelley (Musik), 1872',
  difficulty: 'intermediate',
  type: 'chords',
  key: 'G',
  timeSignature: '3/4',
  tempo: 96,
  genre: ['Folk', 'Country'],
  album: 'Smith County Pioneer (1873)',
  year: 1873,
  vocalRange: ['D4', 'D5'],
  notes: 'Walzer-Anschlag: Bass – Ab – Ab (Zählzeit 1 – 2 – 3), gerne mit Wechselbass. Griffe G, G7, C, Cm, D7, A7. Herausforderung: der Mollsubdominant-Akkord Cm (Barré im 3. Bund) und das ruhige Tempo sauber halten.',
  source: `# Walzer: Bass – Ab – Ab

{c: Strophe 1}
Oh, [G]give me a home where the [G7]buffalo [C]roam, [Cm]
Where the [G]deer and the antelope [A7]play, [D7]
Where [G]seldom is heard a dis[G7]couraging [C]word, [Cm]
And the [G]skies are not [D7]cloudy all [G]day.

{soc}
[D7]Home, [G]home on the range,
Where the deer and the antelope [D7]play,
Where [G]seldom is heard a dis[G7]couraging [C]word, [Cm]
And the [G]skies are not [D7]cloudy all [G]day.
{eoc}

{c: Strophe 2}
How [G]often at night when the [G7]heavens are [C]bright [Cm]
With the [G]light from the glittering [A7]stars, [D7]
Have I [G]stood here amazed and [G7]asked as I [C]gazed [Cm]
If their [G]glory ex[D7]ceeds that of [G]ours.

{c: Strophe 3}
Where the [G]air is so pure, the [G7]zephyrs so [C]free, [Cm]
The [G]breezes so balmy and [A7]light, [D7]
That I [G]would not exchange my [G7]home on the [C]range [Cm]
For [G]all of the [D7]cities so [G]bright.`,
}

export default song
