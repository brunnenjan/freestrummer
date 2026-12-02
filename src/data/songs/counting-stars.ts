import type { Song } from '../../types'

const song: Song = {
  id: 'counting-stars',
  title: 'Counting Stars',
  artist: 'OneRepublic (Text/Musik: Ryan Tedder)',
  difficulty: 'intermediate',
  type: 'chords',
  chordsOnly: true,
  genre: ['Pop'],
  album: 'Native',
  year: 2013,
  key: 'C#m',
  timeSignature: '4/4',
  tempo: 122,
  group: 'counting-stars',
  version: 'Original-Akkorde',
  notes: 'Originaltonart C#m ohne Kapo, durchgehend die Schleife C#m – E – B – A, ein Akkord pro Takt. Treibender Sechzehntel-Anschlag ↓ ↓ ↑ ↑ ↓ ↑ ↓ ↑; anstrengend sind die vier Barrégriffe im schnellen Tempo.',
  source: `# Ein Akkord pro Takt – Schleife über den ganzen Song
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑ ↓ ↑

{c: Intro}
[C#m] [E] [B] [A]
# 2× spielen

{c: Strophe}
[C#m] [E] [B] [A]
# 2× spielen, nur Achtel-Abschläge

{c: Pre-Chorus}
[C#m] [E] [B] [A]
# 2× spielen

{c: Refrain}
[C#m] [E] [B] [A]
# 4× spielen, voll anschlagen

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Bridge}
[C#m] [E] [B] [A]
# 4× spielen, langsam steigern

{c: Refrain / Outro}
[C#m] [E] [B] [A]
# wiederholen, auf [C#m] enden`,
}

export default song
