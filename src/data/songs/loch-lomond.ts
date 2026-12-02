import type { Song } from '../../types'

const song: Song = {
  id: 'loch-lomond',
  title: 'Loch Lomond',
  artist: 'Traditionell (Schottland)',
  difficulty: 'beginner',
  type: 'chords',
  key: 'G',
  timeSignature: '4/4',
  tempo: 84,
  genre: ['Irish & Celtic', 'Folk'],
  album: 'Vocal Melodies of Scotland (1841)',
  year: 1841,
  vocalRange: ['D4', 'E5'],
  notes: 'Sanfter Anschlag: Ab – Ab Auf – Auf Ab Auf, oder Bass-Zupfen. Griffe G, C, D, D7, Em. Herausforderung: der Refrain steigt hoch – auf Atmung achten und die Viertel-Auftakte sauber setzen.',
  source: `# Anschlag pro Takt: Ab – Ab Auf – Auf Ab Auf

{c: Strophe 1}
By yon [G]bonnie banks and by [Em]yon bonnie [C]braes,
Where the [G]sun shines bright on Loch [D]Lomond, [D7]
Where [G]me and my true love were [Em]ever wont to [C]gae
On the [G]bonnie, bonnie [D7]banks o' Loch [G]Lomond.

{soc}
O ye'll [G]tak' the high road, and [Em]I'll tak' the low [C]road,
And [G]I'll be in Scotland a[D]fore ye, [D7]
But [G]me and my true love will [Em]never meet a[C]gain
On the [G]bonnie, bonnie [D7]banks o' Loch [G]Lomond.
{eoc}

{c: Strophe 2}
'Twas [G]there that we parted in [Em]yon shady [C]glen,
On the [G]steep, steep side o' Ben [D]Lomon', [D7]
Where in [G]purple hue the Hieland [Em]hills we [C]view,
And the [G]moon coming [D7]out in the [G]gloaming.

{c: Strophe 3}
The wee [G]birdies sing and the [Em]wild flowers [C]spring,
And in [G]sunshine the waters are [D]sleeping, [D7]
But the [G]broken heart it kens nae [Em]second spring a[C]gain,
Though the [G]waefu' may [D7]cease frae their [G]greeting.`,
}

export default song
