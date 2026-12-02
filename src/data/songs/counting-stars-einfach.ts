import type { Song } from '../../types'

const song: Song = {
  id: 'counting-stars-einfach',
  title: 'Counting Stars',
  artist: 'OneRepublic (Text/Musik: Ryan Tedder)',
  difficulty: 'beginner',
  type: 'chords',
  chordsOnly: true,
  genre: ['Pop'],
  album: 'Native',
  year: 2013,
  key: 'Am',
  capo: 4,
  timeSignature: '4/4',
  tempo: 110,
  group: 'counting-stars',
  version: 'Einfache Akkorde',
  notes: 'Mit Kapo im 4. Bund klingen Am, C, G und Fmaj7 in der Originaltonart C#m. Zum Einstieg reicht ↓ ↓ ↑ ↑ ↓ ↑ pro Takt; Fmaj7 statt F erspart den Barré.',
  source: `# Kapo 4 · ein Akkord pro Takt – Schleife über den ganzen Song
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[Am] [C] [G] [Fmaj7]
# 2× spielen

{c: Pre-Chorus}
[Am] [C] [G] [Fmaj7]
# 2× spielen

{c: Refrain}
[Am] [C] [G] [Fmaj7]
# 4× spielen

{c: Bridge / Outro}
[Am] [C] [G] [Fmaj7]
# wiederholen, auf [Am] enden`,
}

export default song
