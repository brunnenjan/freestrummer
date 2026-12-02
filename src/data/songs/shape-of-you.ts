import type { Song } from '../../types'

const song: Song = {
  id: 'shape-of-you',
  title: 'Shape of You',
  artist: 'Ed Sheeran',
  difficulty: 'intermediate',
  type: 'chords',
  chordsOnly: true,
  genre: ['Pop'],
  album: '÷',
  year: 2017,
  key: 'C#m',
  timeSignature: '4/4',
  tempo: 96,
  group: 'shape-of-you',
  version: 'Original-Akkorde',
  notes: 'Originaltonart C#m ohne Kapo: C#m, F#m, A und B – ein Akkord pro Takt, die ganze Zeit dieselbe Schleife. Perkussiver Sechzehntel-Anschlag mit Dämpfer (Handballen-Klatsch auf 2 und 4); schwierig sind die Barrégriffe im tanzbaren Tempo.',
  source: `# Ein Akkord pro Takt – Schleife über den ganzen Song
# Anschlag: ↓ x ↑ ↓ x ↑ (x = Dämpfer/Perkussion)

{c: Intro}
[C#m] [F#m] [A] [B]
# 2× spielen

{c: Strophe}
[C#m] [F#m] [A] [B]
# 4× spielen

{c: Pre-Chorus}
[C#m] [F#m] [A] [B]
# 2× spielen

{c: Refrain}
[C#m] [F#m] [A] [B]
# 4× spielen

{c: Post-Chorus}
[C#m] [F#m] [A] [B]
# 2× spielen

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Bridge}
[C#m] [F#m] [A] [B]
# 4× spielen, zurückhaltend

{c: Refrain / Outro}
[C#m] [F#m] [A] [B]
# wiederholen, auf [C#m] enden`,
}

export default song
