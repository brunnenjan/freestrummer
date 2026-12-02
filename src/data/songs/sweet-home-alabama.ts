import type { Song } from '../../types'

const song: Song = {
  id: 'sweet-home-alabama',
  title: 'Sweet Home Alabama',
  artist: 'Lynyrd Skynyrd (Text/Musik: Ronnie Van Zant, Ed King, Gary Rossington)',
  difficulty: 'beginner',
  type: 'chords',
  chordsOnly: true,
  genre: ['Rock', 'Country'],
  album: 'Second Helping',
  year: 1974,
  key: 'D',
  timeSignature: '4/4',
  tempo: 98,
  notes: 'Fast der ganze Song ist die Schleife D – Cadd9 – G (D einen Takt, Cadd9 und G je einen halben Takt, dann G einen Takt). Lockerer Achtel-Anschlag ↓ ↓ ↑ ↑ ↓ ↑ mit Southern-Rock-Swing; knifflig ist nur der kurze Teil mit F, C und D.',
  source: `# Schleife: D (1 Takt) – Cadd9 (½) – G (½ + 1 Takt)
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[D] [Cadd9] [G]
# 4× spielen

{c: Strophe}
[D] [Cadd9] [G]
# 4× spielen

{c: Refrain}
[D] [Cadd9] [G]
# 4× spielen

{c: Solo}
[D] [Cadd9] [G]
# 4× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Zwischenteil}
[F] [C] [D]
[F] [C] [D]
# 2× spielen, dann zurück zur Schleife

{c: Refrain / Outro}
[D] [Cadd9] [G]
# wiederholen und ausblenden`,
}

export default song
