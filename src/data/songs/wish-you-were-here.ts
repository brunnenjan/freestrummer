import type { Song } from '../../types'

const song: Song = {
  id: 'wish-you-were-here',
  title: 'Wish You Were Here',
  artist: 'Pink Floyd (Text/Musik: Roger Waters, David Gilmour)',
  difficulty: 'intermediate',
  type: 'chords',
  chordsOnly: true,
  genre: ['Rock'],
  album: 'Wish You Were Here',
  year: 1975,
  key: 'G',
  timeSignature: '4/4',
  tempo: 60,
  notes: 'Akustischer Anschlag mit vielen Bass-Hammer-ons; Grundmuster ↓ ↓ ↑ ↑ ↓ ↑ mit Wechselbass. Knifflig sind die Basstöne D/F# und Am/E sowie die gehaltenen Ring- und kleinen Finger auf H- und e-Saite (3. Bund) bei Em7, G und A7sus4.',
  source: `# Ein Akkord pro Takt, wo zwei stehen: je zwei Schläge
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[Em7] [G] [Em7] [G]
[Em7] [A7sus4] [Em7] [A7sus4] [G]
# Gitarre spielt darüber eine Melodie – hier nur die Akkorde

{c: Strophe}
[C] [D/F#] [Am/E] [G]
[D/F#] [C] [Am] [G]

{c: Zwischenspiel}
[Em7] [G] [Em7] [G]
[Em7] [A7sus4] [Em7] [A7sus4] [G]

{c: Strophe 2}
[C] [D/F#] [Am/E] [G]
[D/F#] [C] [Am] [G]

{c: Zwischenspiel}
[Em7] [G] [Em7] [G]
[Em7] [A7sus4] [Em7] [A7sus4] [G]

{c: Strophe 3}
[C] [D/F#] [Am/E] [G]
[D/F#] [C] [Am] [G]

{c: Outro}
[Em7] [G] [Em7] [G]
[Em7] [A7sus4] [Em7] [A7sus4] [G]`,
}

export default song
