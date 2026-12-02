import type { Song } from '../../types'

const song: Song = {
  id: 'auld-lang-syne',
  title: 'Auld Lang Syne',
  artist: 'Robert Burns (Text, 1788) · Traditionell',
  difficulty: 'beginner',
  type: 'chords',
  genre: ['Irish & Celtic', 'Folk'],
  album: 'Scots Musical Museum (1796)',
  year: 1788,
  vocalRange: ['D4', 'E5'],
  key: 'G',
  timeSignature: '4/4',
  tempo: 88,
  notes: 'Ruhiger Anschlag: Bass – Ab – Auf – Ab – Auf. Neu ist nur der Wechsel Em → C → D7 am Ende jeder Zeile.',
  source: `# Anschlag: Bass auf 1, dann Ab Auf Ab Auf

{c: Strophe 1}
Should [G]auld acquaintance [D7]be forgot,
And [G]never brought to [C]mind?
Should [G]auld acquaintance [D7]be forgot,
And [Em]auld [C]lang [D7]syne? [G]

{soc}
For [G]auld lang syne, my [D7]dear,
For [G]auld lang [C]syne,
We'll [G]tak a cup o' [D7]kindness yet,
For [Em]auld [C]lang [D7]syne. [G]
{eoc}

{c: Strophe 2}
And [G]there's a hand, my [D7]trusty fiere!
And [G]gie's a hand o' [C]thine!
And we'll [G]tak a right gude-[D7]willie waught,
For [Em]auld [C]lang [D7]syne. [G]

{soc}
For [G]auld lang syne, my [D7]dear,
For [G]auld lang [C]syne,
We'll [G]tak a cup o' [D7]kindness yet,
For [Em]auld [C]lang [D7]syne. [G]
{eoc}`,
}

export default song
