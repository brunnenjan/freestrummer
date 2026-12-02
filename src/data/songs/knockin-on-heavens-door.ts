import type { Song } from '../../types'

const song: Song = {
  id: 'knockin-on-heavens-door',
  title: "Knockin' on Heaven's Door",
  artist: 'Bob Dylan',
  difficulty: 'beginner',
  type: 'chords',
  vocalRange: ['B2', 'D4'],
  chordsOnly: true,
  genre: ['Rock', 'Folk'],
  album: 'Pat Garrett & Billy the Kid',
  year: 1973,
  key: 'G',
  timeSignature: '4/4',
  tempo: 69,
  notes: 'Nur vier Akkorde, je zwei pro Takt bzw. ein ganzer Takt pro Akkord; Anschlag ↓ ↓ ↑ ↑ ↓ ↑. Einziger Stolperstein ist der Wechsel zwischen Am7 und C – auf saubere Bässe achten.',
  source: `# Ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [D] [Am7] [Am7]
[G] [D] [C] [C]

{c: Strophe}
[G] [D] [Am7] [Am7]
[G] [D] [C] [C]
# 2× spielen

{c: Refrain}
[G] [D] [Am7] [Am7]
[G] [D] [C] [C]
# 4× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Outro}
[G] [D] [C] [C]
# ausklingen lassen auf [G]`,
}

export default song
