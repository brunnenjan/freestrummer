import type { Song } from '../../types'

const song: Song = {
  id: 'amazing-grace-jazz',
  title: 'Amazing Grace',
  artist: 'John Newton (Text, 1779) · Traditionell',
  difficulty: 'advanced',
  type: 'chords',
  genre: ['Gospel & Spiritual'],
  album: 'Olney Hymns (1779)',
  year: 1779,
  vocalRange: ['D4', 'D5'],
  key: 'G',
  timeSignature: '3/4',
  tempo: 72,
  group: 'amazing-grace',
  version: 'Jazz-Reharmonisierung',
  notes: 'Ruhiger Jazz-Walzer: Daumen auf Zählzeit 1, Finger zupfen die Akkordtöne auf 2 und 3. Die Herausforderung sind die schnellen Durchgangsakkorde (B7, E7, A7, Cm6) und saubere Septakkord-Griffe ohne Leersaiten.',
  source: `# Daumen: Grundton auf 1 · Finger (i-m-a): Akkord auf 2 und 3
# Akkorde in Klammern am Zeilenende sind Durchgangsakkorde (je eine Zählzeit)

{c: Intro}
[Gmaj7] [Em7] [Am7] [D7sus4] [D7]

{c: Strophe 1}
A[D7]mazing [Gmaj7]grace, how [G7]sweet the [Cmaj7]sound, [Cm6]
That [Gmaj7]saved a [Em7]wretch like [A7]me! [Am7] [D7]
I [Gmaj7]once was [B7]lost, but [Em7]now am [A7]found,
Was [Am7]blind, but [D7sus4]now I [G6]see. [E7] [Am7] [D7]

{c: Strophe 2}
'Twas [Gmaj7]grace that [G7]taught my [Cmaj7]heart to [Cm6]fear,
And [Bm7]grace my [E7]fears re[Am7]lieved; [D7sus4] [D7]
How [Gmaj7]precious [B7]did that [Em7]grace ap[A7]pear
The [Am7]hour I [D7]first be[Gmaj7]lieved.

{c: Schluss}
[Cmaj7] [Cm6] [Gmaj7] [E7] [Am7] [D7sus4] [D7] [Gmaj7]`,
}

export default song
