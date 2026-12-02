import type { Song } from '../../types'

const song: Song = {
  id: 'wonderwall-einfach',
  title: 'Wonderwall',
  artist: 'Oasis (Text/Musik: Noel Gallagher)',
  difficulty: 'beginner',
  type: 'chords',
  vocalRange: ['B2', 'D4'],
  chordsOnly: true,
  genre: ['Rock', 'Indie'],
  album: "(What's the Story) Morning Glory? (1995)",
  year: 1995,
  key: 'Em',
  capo: 2,
  timeSignature: '4/4',
  tempo: 80,
  group: 'wonderwall',
  version: 'Einfache Akkorde',
  notes: 'Vereinfachte Fassung mit Kapo im 2. Bund und den Grundakkorden Em, G, D, A und C. Anschlag zuerst nur ↓ ↓ ↑ ↑ ↓ ↑ pro Akkord; später kann man auf die Original-Griffe mit liegenbleibenden Fingern umsteigen.',
  source: `# Kapo 2 · ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[Em] [G] [D] [A]
# 4× spielen

{c: Pre-Chorus}
[C] [D] [Em]
[C] [D] [Em]
[C] [D] [Em]
[C] [D] [A]

{c: Refrain}
[C] [Em] [G] [Em]
# 4× spielen

{c: Outro}
[C] [Em] [G] [Em]
# wiederholen, auf [Em] enden`,
}

export default song
