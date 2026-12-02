import type { Song } from '../../types'

const song: Song = {
  id: 'we-wish-you-a-merry-christmas',
  title: 'We Wish You a Merry Christmas',
  artist: 'Traditionell (England, West Country)',
  difficulty: 'intermediate',
  type: 'chords',
  key: 'G',
  timeSignature: '3/4',
  tempo: 132,
  genre: ['Weihnachten', 'Kinderlied'],
  album: 'Volksweise',
  year: 1935,
  vocalRange: ['D4', 'D5'],
  notes: 'Schwungvoller Walzer-Anschlag: Bass – Ab – Ab. Griffe G, C, A7, D, B7, Em, D7. Herausforderung: der Quintfall G → C → A7 → D → B7 → Em – fast jeder Takt bringt einen neuen Griff.',
  source: `# Walzer: Bass – Ab – Ab

{c: Strophe 1}
We [G]wish you a merry [C]Christmas,
We [A7]wish you a merry [D]Christmas,
We [B7]wish you a merry [Em]Christmas
And a [C]happy [D7]New [G]Year!

{soc}
Good [G]tidings we [D]bring
To [A7]you and your [D]kin;
Good [G]tidings for [B7]Christmas [Em]
And a [C]happy [D7]New [G]Year!
{eoc}

{c: Strophe 2}
Oh, [G]bring us a figgy [C]pudding,
Oh, [A7]bring us a figgy [D]pudding,
Oh, [B7]bring us a figgy [Em]pudding
And a [C]cup of [D7]good [G]cheer!

{c: Strophe 3}
We [G]won't go until we [C]get some,
We [A7]won't go until we [D]get some,
We [B7]won't go until we [Em]get some,
So [C]bring some [D7]out [G]here!`,
}

export default song
