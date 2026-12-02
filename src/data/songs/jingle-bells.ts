import type { Song } from '../../types'

const song: Song = {
  id: 'jingle-bells',
  title: 'Jingle Bells',
  artist: 'James Lord Pierpont (1857)',
  difficulty: 'beginner',
  type: 'chords',
  key: 'G',
  timeSignature: '4/4',
  tempo: 120,
  genre: ['Weihnachten', 'Kinderlied'],
  album: 'One Horse Open Sleigh (1857)',
  year: 1857,
  vocalRange: ['D4', 'D5'],
  notes: 'Flotter Anschlag: Ab – Ab Auf – Auf Ab Auf oder Wechselbass. Griffe G, C, Am, D7. Herausforderung: im Refrain die schnellen Wechsel G → C → G → D7 im Tempo halten.',
  source: `# Anschlag pro Takt: Ab – Ab Auf – Auf Ab Auf

{c: Strophe 1}
[G]Dashing through the snow
In a one-horse open [C]sleigh,
[Am]O'er the fields we [D7]go,
Laughing all the [G]way;
[G]Bells on bob-tail ring,
Making spirits [C]bright;
What [Am]fun it is to [D7]ride and sing
A sleighing song to[G]night! [D7]

{soc}
Oh, [G]jingle bells, jingle bells,
Jingle all the way!
[C]Oh, what fun it [G]is to ride
In a [A7]one-horse open [D7]sleigh, hey!
[G]Jingle bells, jingle bells,
Jingle all the way!
[C]Oh, what fun it [G]is to ride
In a [D7]one-horse open [G]sleigh!
{eoc}

{c: Strophe 2}
[G]A day or two ago
I thought I'd take a [C]ride,
And [Am]soon Miss Fanny [D7]Bright
Was seated by my [G]side;
The [G]horse was lean and lank,
Misfortune seemed his [C]lot,
He [Am]got into a [D7]drifted bank,
And we, we got up[G]sot. [D7]`,
}

export default song
