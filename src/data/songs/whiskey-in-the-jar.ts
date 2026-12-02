import type { Song } from '../../types'

const song: Song = {
  id: 'whiskey-in-the-jar',
  title: 'Whiskey in the Jar',
  artist: 'Traditionell (Irland)',
  difficulty: 'intermediate',
  type: 'chords',
  genre: ['Irish & Celtic', 'Folk'],
  album: 'Volksweise (Irland)',
  vocalRange: ['D4', 'E5'],
  key: 'G',
  timeSignature: '4/4',
  tempo: 120,
  notes: 'Treibender Folk-Anschlag: Ab – Ab Auf – Auf Ab Auf. Herausforderung ist das Tempo der vielen Textsilben und der schnelle Wechsel G → G7 → C im Refrain.',
  source: `# Anschlag pro Takt: Ab – Ab Auf – Auf Ab Auf

{c: Strophe 1}
As [G]I was going over the [Em]far famed Kerry mountains,
I [C]met with Captain Farrell and his [G]money he was counting.
I [G]first produced my pistol and I [Em]then produced my rapier,
Saying [C]"Stand and deliver, for [G]you are a bold de[D]ceiver."

{soc}
Musha [D]ring dumma do damma [G]da, [G7]
Whack for my [C]daddy-o,
Whack for my [G]daddy-o,
There's [D]whiskey in the [G]jar. [D7]
{eoc}

{c: Strophe 2}
I [G]counted out his money and it [Em]made a pretty penny,
I [C]put it in my pocket and I [G]took it home to Jenny.
She [G]sighed and she swore that she [Em]never would deceive me,
But the [C]devil take the women, for they [G]never can be [D]easy.

{soc}
Musha [D]ring dumma do damma [G]da, [G7]
Whack for my [C]daddy-o,
Whack for my [G]daddy-o,
There's [D]whiskey in the [G]jar.
{eoc}`,
}

export default song
