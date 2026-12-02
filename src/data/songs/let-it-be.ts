import type { Song } from '../../types'

const song: Song = {
  id: 'let-it-be',
  title: 'Let It Be',
  artist: 'The Beatles (Text/Musik: Lennon/McCartney)',
  difficulty: 'beginner',
  type: 'chords',
  vocalRange: ['G3', 'G4'],
  chordsOnly: true,
  genre: ['Pop', 'Rock'],
  album: 'Let It Be',
  year: 1970,
  key: 'C',
  timeSignature: '4/4',
  tempo: 72,
  notes: 'Ruhiger Viertel-Anschlag ↓ ↓ ↓ ↓ oder ↓ ↓ ↑ ↑ ↓ ↑, zwei Akkorde pro Takt. Knifflig ist nur der schnelle Wechsel von F nach C – wer den F-Barré noch nicht kann, nimmt Fmaj7.',
  source: `# Zwei Akkorde pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[C] [G] [Am] [F]
[C] [G] [F] [C]

{c: Strophe}
[C] [G] [Am] [F]
[C] [G] [F] [C]
[C] [G] [Am] [F]
[C] [G] [F] [C]

{c: Refrain}
[Am] [G] [F] [C]
[C] [G] [F] [C]

{c: Zwischenspiel}
[F] [C] [G] [F] [C]

{c: Solo}
[C] [G] [Am] [F]
[C] [G] [F] [C]
# 2× spielen

{c: Strophe / Refrain}
# wie oben, Refrain am Ende 2× spielen

{c: Outro}
[F] [C] [G] [F] [C]`,
}

export default song
