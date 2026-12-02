import type { Song } from '../../types'

const song: Song = {
  id: 'brown-eyed-girl',
  title: 'Brown Eyed Girl',
  artist: 'Van Morrison',
  difficulty: 'beginner',
  type: 'chords',
  vocalRange: ['D3', 'E4'],
  chordsOnly: true,
  genre: ['Rock', 'Pop'],
  album: "Blowin' Your Mind! (1967)",
  year: 1967,
  key: 'G',
  timeSignature: '4/4',
  tempo: 150,
  notes: 'Fröhlicher Achtel-Anschlag ↓ ↓ ↑ ↑ ↓ ↑ im flotten Tempo, ein Akkord pro Takt. Knifflig sind nur die schnellen Wechsel im Refrain und der kurze D7-Stopp vor dem Mitsingteil.',
  source: `# Ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [C] [G] [D]
# 2× spielen

{c: Strophe}
[G] [C] [G] [D]
[G] [C] [G] [D]
[G] [C] [G] [D]
[G] [C] [G] [D]

{c: Refrain}
[C] [D] [G] [Em]
[C] [D] [G] [D]
[G] [C] [G] [D]

{c: Strophe 2 / Refrain}
# wie oben

{c: Mitsingteil}
[D7] [D7]
[G] [C] [G] [D]
[G] [C] [G] [D]

{c: Strophe 3 / Refrain}
# wie oben

{c: Outro}
[G] [C] [G] [D]
# wiederholen, auf [G] enden`,
}

export default song
