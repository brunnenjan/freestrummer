import type { Song } from '../../types'

const song: Song = {
  id: 'leaving-on-a-jet-plane',
  title: 'Leaving on a Jet Plane',
  artist: 'Peter, Paul and Mary (Text/Musik: John Denver)',
  difficulty: 'beginner',
  type: 'chords',
  vocalRange: ['B3', 'D5'],
  chordsOnly: true,
  genre: ['Folk', 'Pop'],
  album: 'Album 1700',
  year: 1967,
  key: 'G',
  timeSignature: '4/4',
  tempo: 76,
  notes: 'Nur drei Akkorde – G, C und D – mit ruhigem Folk-Anschlag ↓ ↓ ↑ ↑ ↓ ↑ oder Wechselbass-Picking. Ideal zum Üben des G–C-Wechsels; Ring- und kleiner Finger können bei beiden Griffen auf der H-Saite (3. Bund) liegen bleiben.',
  source: `# Ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [C] [G] [C]

{c: Strophe}
[G] [C] [G] [C]
[G] [C] [D] [D]
[G] [C] [G] [C]
[G] [C] [D] [D]

{c: Refrain}
[G] [C] [G] [C]
[G] [C] [D] [D]
[G] [C] [G] [C]
[G] [C] [D] [D]

{c: Strophe 2 / Refrain}
# wie oben

{c: Strophe 3 / Refrain}
# wie oben, letzten Refrain 2× spielen

{c: Outro}
[G] [C] [D] [G]`,
}

export default song
