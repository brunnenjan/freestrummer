import type { Song } from '../../types'

const song: Song = {
  id: 'shape-of-you-einfach',
  title: 'Shape of You',
  artist: 'Ed Sheeran',
  difficulty: 'beginner',
  type: 'chords',
  chordsOnly: true,
  genre: ['Pop'],
  album: '÷',
  year: 2017,
  key: 'Am',
  capo: 4,
  timeSignature: '4/4',
  tempo: 90,
  group: 'shape-of-you',
  version: 'Einfache Akkorde',
  notes: 'Mit Kapo im 4. Bund klingen Am, Dm, Fmaj7 und G in der Originaltonart C#m. Zuerst einfach ↓ ↓ ↑ ↑ ↓ ↑ pro Takt, später den perkussiven Dämpfer auf 2 und 4 dazunehmen.',
  source: `# Kapo 4 · ein Akkord pro Takt – Schleife über den ganzen Song
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[Am] [Dm] [Fmaj7] [G]
# 4× spielen

{c: Pre-Chorus}
[Am] [Dm] [Fmaj7] [G]
# 2× spielen

{c: Refrain}
[Am] [Dm] [Fmaj7] [G]
# 4× spielen

{c: Bridge / Outro}
[Am] [Dm] [Fmaj7] [G]
# wiederholen, auf [Am] enden`,
}

export default song
