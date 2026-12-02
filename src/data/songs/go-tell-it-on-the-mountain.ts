import type { Song } from '../../types'

const song: Song = {
  id: 'go-tell-it-on-the-mountain',
  title: 'Go Tell It on the Mountain',
  artist: 'Spiritual (USA) · John Wesley Work Jr. (Strophen, 1907)',
  difficulty: 'beginner',
  type: 'chords',
  key: 'G',
  timeSignature: '4/4',
  tempo: 100,
  genre: ['Gospel & Spiritual', 'Weihnachten'],
  album: 'Folk Songs of the American Negro (1907)',
  year: 1907,
  vocalRange: ['D4', 'D5'],
  notes: 'Kräftiger Anschlag mit Betonung auf 2 und 4: Ab – Ab Auf – Auf Ab Auf. Griffe G, C, D, Em. Herausforderung: der schnelle Wechsel C → G → D in der letzten Refrainzeile.',
  source: `# Anschlag pro Takt: Ab – Ab Auf – Auf Ab Auf

{soc}
Go, [G]tell it on the [C]mountain,
[G]Over the hills and [Em]every[D]where;
Go, [G]tell it on the [C]mountain
That [G]Jesus [D]Christ is [G]born.
{eoc}

{c: Strophe 1}
While [G]shepherds kept their [C]watching
O'er [G]silent flocks by [D]night,
Be[G]hold throughout the [C]heavens
There [G]shone a [D]holy [G]light.

{c: Strophe 2}
The [G]shepherds feared and [C]trembled
When [G]lo! above the [D]earth
Rang [G]out the angel [C]chorus
That [G]hailed our [D]Saviour's [G]birth.

{c: Strophe 3}
Down [G]in a lowly [C]manger
The [G]humble Christ was [D]born,
And [G]God sent us sal[C]vation
That [G]blessed [D]Christmas [G]morn.`,
}

export default song
