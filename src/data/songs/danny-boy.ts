import type { Song } from '../../types'

const song: Song = {
  id: 'danny-boy',
  title: 'Danny Boy',
  artist: 'Frederic Weatherly (Text, 1913) · Londonderry Air (traditionell)',
  difficulty: 'intermediate',
  type: 'chords',
  genre: ['Irish & Celtic', 'Folk'],
  album: 'Londonderry Air (Petrie Collection, 1855)',
  year: 1913,
  vocalRange: ['G3', 'C5'],
  key: 'C',
  timeSignature: '4/4',
  tempo: 66,
  notes: 'Langsames Fingerpicking: Daumen auf 1 und 3, dazu Finger auf G – H – e. Herausforderung sind die Zwischendominanten (E7, A7, D7) und die Umkehrungen C/E und C/G mit klarem Bass.',
  source: `# Picking pro Halbtakt: Daumen (Bass) – G – H – e
# C/E: C-Griff mit e-Basssaite leer · C/G: C-Griff, Ringfinger auf der tiefen E-Saite (3. Bund)

{c: Strophe 1}
Oh, Danny [C]boy, the [C7]pipes, the [F]pipes are [Fm]call[C]ing
From [C/E]glen to [Am]glen, and [D7]down the mountain [G]side. [G7]
The summer's [C]gone, and [C7]all the [F]roses [Fm]fall[C]ing,
It's [C/G]you, it's [Am]you must [D7]go and [G7]I must [C]bide. [G7]

But come ye [C]back when [F]summer's [G]in the [C]mea[Am]dow,
Or when the [C]valley's [F]hushed and [E7]white with [Am]snow, [G7]
It's I'll be [C]here in [C7]sunshine [F]or in [Fm]sha[C]dow,
Oh, Danny [C/G]boy, oh [A7]Danny [Dm7]boy, I [G7]love you [C]so!

{c: Strophe 2}
But when ye [C]come, and [C7]all the [F]flowers are [Fm]dy[C]ing,
If [C/E]I am [Am]dead, as [D7]dead I well may [G]be, [G7]
Ye'll come and [C]find the [C7]place where [F]I am [Fm]ly[C]ing,
And [C/G]kneel and [Am]say an [D7]Ave [G7]there for [C]me. [G7]

And I shall [C]hear, though [F]soft you [G]tread a[C]bove [Am]me,
And all my [C]grave will [F]warmer, [E7]sweeter [Am]be, [G7]
For you will [C]bend and [C7]tell me [F]that you [Fm]love [C]me,
And I shall [C/G]sleep in [A7]peace un[Dm7]til you [G7]come to [C]me.`,
}

export default song
