import type { Song } from '../../types'

const song: Song = {
  id: 'swing-low',
  title: 'Swing Low, Sweet Chariot',
  artist: 'Spiritual (USA, 19. Jh.)',
  difficulty: 'beginner',
  type: 'chords',
  genre: ['Gospel & Spiritual'],
  album: 'Spiritual (USA)',
  vocalRange: ['A3', 'B4'],
  key: 'D',
  timeSignature: '4/4',
  tempo: 76,
  notes: 'Ruhiger Anschlag: ab – ab – auf – auf – ab. Griffe: D, G, A7.',
  source: `{soc}
[D]Swing low, sweet [G]chari[D]ot,
Comin' for to carry me [A7]home;
[D]Swing low, sweet [G]chari[D]ot,
Comin' for to [A7]carry me [D]home.
{eoc}

{c: Strophe 1}
I [D]looked over Jordan, and [G]what did I [D]see,
Comin' for to carry me [A7]home?
A [D]band of angels [G]comin' after [D]me,
Comin' for to [A7]carry me [D]home.

{c: Strophe 2}
If [D]you get there be[G]fore I [D]do,
Comin' for to carry me [A7]home,
Tell [D]all my friends I'm [G]comin' there [D]too,
Comin' for to [A7]carry me [D]home.`,
}

export default song
