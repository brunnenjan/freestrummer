import type { Song } from '../../types'

const song: Song = {
  id: 'bad-moon-rising',
  title: 'Bad Moon Rising',
  artist: 'Creedence Clearwater Revival (Text/Musik: John Fogerty)',
  difficulty: 'beginner',
  type: 'chords',
  chordsOnly: true,
  genre: ['Rock', 'Country'],
  album: 'Green River',
  year: 1969,
  key: 'D',
  timeSignature: '4/4',
  tempo: 179,
  notes: 'Schneller Achtel-Anschlag ↓ ↑ ↓ ↑ mit kräftiger Eins; nur drei Akkorde – D, A und G. Knifflig ist das Tempo: A und G stehen jeweils nur einen halben Takt, also früh umgreifen.',
  source: `# D jeweils einen Takt, A und G je einen halben Takt
# Anschlag: ↓ ↑ ↓ ↑ (Country-Rock-Shuffle)

{c: Intro}
[D] [A] [G] [D]
# 2× spielen

{c: Strophe}
[D] [A] [G] [D]
[D] [A] [G] [D]
[D] [A] [G] [D]
[D] [A] [G] [D]

{c: Refrain}
[G] [G] [D] [D]
[A] [G] [D] [D]

{c: Strophe 2 / Refrain}
# wie oben

{c: Solo}
[D] [A] [G] [D]
# 2× spielen, dann Refrain

{c: Strophe 3 / Refrain}
# wie oben, Refrain 2× spielen

{c: Outro}
[A] [G] [D]`,
}

export default song
