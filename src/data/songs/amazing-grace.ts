import type { Song } from '../../types'

const song: Song = {
  id: 'amazing-grace',
  title: 'Amazing Grace',
  artist: 'John Newton (Text, 1779) · Traditionell',
  difficulty: 'beginner',
  type: 'chords',
  genre: ['Gospel & Spiritual'],
  album: 'Olney Hymns (1779)',
  year: 1779,
  vocalRange: ['D4', 'D5'],
  key: 'G',
  timeSignature: '3/4',
  tempo: 80,
  group: 'amazing-grace',
  version: 'Akkorde & Gesang',
  notes: 'Walzer-Anschlag: Bass – Akkord – Akkord (Zählzeit 1 – 2 – 3). Nur vier Griffe: G, G7, C, D (+ Em).',
  source: `{c: Strophe 1}
A[G]mazing [G7]grace, how [C]sweet the [G]sound
That [G]saved a [Em]wretch like [D]me! [D7]
I [G]once was [G7]lost, but [C]now am [G]found,
Was [Em]blind, but [D7]now I [G]see.

{c: Strophe 2}
'Twas [G]grace that [G7]taught my [C]heart to [G]fear,
And [G]grace my [Em]fears re[D]lieved; [D7]
How [G]precious [G7]did that [C]grace ap[G]pear
The [Em]hour I [D7]first be[G]lieved.

{c: Strophe 3}
Through [G]many [G7]dangers, [C]toils and [G]snares,
I [G]have al[Em]ready [D]come; [D7]
'Tis [G]grace hath [G7]brought me [C]safe thus [G]far,
And [Em]grace will [D7]lead me [G]home.

{c: Strophe 4}
When [G]we've been [G7]there ten [C]thousand [G]years,
Bright [G]shining [Em]as the [D]sun, [D7]
We've [G]no less [G7]days to [C]sing God's [G]praise
Than [Em]when we'd [D7]first be[G]gun.`,
}

export default song
