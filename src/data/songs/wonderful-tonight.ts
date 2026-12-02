import type { Song } from '../../types'

const song: Song = {
  id: 'wonderful-tonight',
  title: 'Wonderful Tonight',
  artist: 'Eric Clapton',
  difficulty: 'beginner',
  type: 'chords',
  chordsOnly: true,
  genre: ['Rock', 'Pop'],
  album: 'Slowhand',
  year: 1977,
  key: 'G',
  timeSignature: '4/4',
  tempo: 96,
  notes: 'Ruhiger Balladen-Anschlag ↓ ↓ ↑ ↑ ↓ ↑ oder Arpeggio, zwei Akkorde pro Takt. Knifflig ist der Bassübergang D/F# nach Em – den Daumen oder Mittelfinger auf das F# der tiefen E-Saite legen.',
  source: `# Zwei Akkorde pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [D/F#] [C] [D]
# 2× spielen (Lead-Gitarre spielt darüber)

{c: Strophe}
[G] [D/F#] [C] [D]
[G] [D/F#] [C] [D]
[C] [D] [G] [D/F#] [Em]
[C] [D] [G] [D]

{c: Zwischenspiel}
[G] [D/F#] [C] [D]
# 2× spielen

{c: Strophe 2}
# wie Strophe 1

{c: Bridge}
[C] [D] [G] [D/F#] [Em]
[C] [D] [C] [D] [G]

{c: Strophe 3}
# wie Strophe 1

{c: Outro}
[G] [D/F#] [C] [D]
# 2× spielen, auf [G] enden`,
}

export default song
