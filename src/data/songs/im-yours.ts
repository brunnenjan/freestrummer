import type { Song } from '../../types'

const song: Song = {
  id: 'im-yours',
  title: "I'm Yours",
  artist: 'Jason Mraz',
  difficulty: 'beginner',
  type: 'chords',
  vocalRange: ['G2', 'E4'],
  chordsOnly: true,
  genre: ['Pop', 'Reggae'],
  album: 'We Sing. We Dance. We Steal Things.',
  year: 2008,
  key: 'G',
  capo: 4,
  timeSignature: '4/4',
  tempo: 151,
  notes: 'Mit Kapo im 4. Bund klingen G, D, Em und C in der Originaltonart B; fast der ganze Song ist diese eine Schleife, ein Akkord pro Takt. Der typische Reggae-Shuffle ↓ x ↓ ↑ x ↑ ↓ ↑ (x = Dämpfer) ist die eigentliche Herausforderung.',
  source: `# Kapo 4 · ein Akkord pro Takt
# Anschlag (Shuffle): ↓ x ↓ ↑ x ↑ ↓ ↑  (x = Dämpfer)

{c: Intro}
[G] [D] [Em] [C]
# 2× spielen

{c: Strophe}
[G] [D] [Em] [C]
# 4× spielen
[D] [D7]

{c: Refrain}
[G] [D] [Em] [C]
# 4× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[G] [D] [Em] [C]
# 4× spielen, leiser

{c: Strophe 3 / Refrain}
# wie oben

{c: Outro}
[G] [D] [Em] [C]
# wiederholen, auf [G] enden`,
}

export default song
