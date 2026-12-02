import type { Song } from '../../types'

const song: Song = {
  id: 'the-water-is-wide',
  title: 'The Water Is Wide',
  artist: 'Traditionell (Schottland/England)',
  difficulty: 'intermediate',
  type: 'chords',
  genre: ['Folk'],
  album: 'Volksweise (Schottland/England)',
  year: 1906,
  vocalRange: ['D4', 'E5'],
  key: 'G',
  timeSignature: '4/4',
  tempo: 72,
  notes: 'Fingerpicking: Daumen auf 1 und 3, Finger im Muster G – H – e – H. Herausforderung sind die Wechsel mit Umkehrungen (D/F#, G/B) und die Vorhaltsakkorde Dsus4 → D.',
  source: `# Picking pro Takt: Bass – G – H – e – Bass – G – H – e
# G/B: G-Griff mit H im Bass (A-Saite, 2. Bund) · D/F#: F# auf der tiefen E-Saite

{c: Strophe 1}
The [G]water is [G/B]wide, I [C]can't cross [G]o'er,
And [Em]neither [Am7]have I [Dsus4]wings to [D]fly.
Give [G]me a [D/F#]boat that can [Em]carry [C]two,
And [Am7]both shall [D7]row, my [G]love and [C]I. [G]

{c: Strophe 2}
A [G]ship there [G/B]is and she [C]sails the [G]sea,
She's [Em]loaded [Am7]deep as [Dsus4]deep can [D]be,
But [G]not so [D/F#]deep as the [Em]love I'm [C]in,
I [Am7]know not [D7]if I [G]sink or [C]swim. [G]

{c: Strophe 3}
I [G]leaned my [G/B]back against an [C]oak, [G]
Thinking [Em]it was a [Am7]trusty [Dsus4]tree, [D]
But [G]first it [D/F#]bent and [Em]then it [C]broke,
So [Am7]did my [D7]love prove [G]false to [C]me. [G]`,
}

export default song
