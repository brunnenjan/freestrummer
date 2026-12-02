import type { Song } from '../../types'

const song: Song = {
  id: 'hotel-california-einfach',
  title: 'Hotel California',
  artist: 'Eagles (Text/Musik: Don Felder, Don Henley, Glenn Frey)',
  difficulty: 'beginner',
  type: 'chords',
  chordsOnly: true,
  genre: ['Rock'],
  album: 'Hotel California',
  year: 1976,
  key: 'Am',
  capo: 7,
  timeSignature: '4/4',
  tempo: 70,
  group: 'hotel-california',
  version: 'Einfache Akkorde',
  notes: 'Mit Kapo im 7. Bund klingen die offenen Griffe Am, E, G, D, Fmaj7, C, Dm in der Originaltonart Bm. Einfacher Anschlag ↓ ↓ ↑ ↑ ↓ ↑ pro Akkord; Fmaj7 ersetzt hier den F-Barré.',
  source: `# Kapo 7 · ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[Am] [E] [G] [D]
[Fmaj7] [C] [Dm] [E]
# 2× spielen

{c: Refrain}
[Fmaj7] [C] [E] [Am]
[Fmaj7] [C] [Dm] [E]
# 2× spielen

{c: Solo / Outro}
[Am] [E] [G] [D]
[Fmaj7] [C] [Dm] [E]
# wiederholen`,
}

export default song
