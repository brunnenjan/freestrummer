import type { Song } from '../../types'

const song: Song = {
  id: 'hey-jude-einfach',
  title: 'Hey Jude',
  artist: 'The Beatles (Text/Musik: Lennon/McCartney)',
  difficulty: 'beginner',
  type: 'chords',
  chordsOnly: true,
  genre: ['Pop', 'Rock'],
  album: 'Single',
  year: 1968,
  key: 'D',
  capo: 3,
  timeSignature: '4/4',
  tempo: 70,
  group: 'hey-jude',
  version: 'Einfache Akkorde',
  notes: 'Mit Kapo im 3. Bund klingen die offenen D-Griffe in der Originaltonart F – ganz ohne Barré. Anschlag ↓ ↓ ↑ ↑ ↓ ↑; in der Bridge statt G/F# einfach G weiterspielen, wenn der Bass-Wechsel noch zu schwer ist.',
  source: `# Kapo 3
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[D] [A] [A7] [D]
[G] [D] [A7] [D]
# 2× spielen

{c: Bridge}
[D7] [G] [G/F#] [Em] [A7] [D]
[D7] [G] [G/F#] [Em] [A7] [D]
[A7]

{c: Strophe}
[D] [A] [A7] [D]
[G] [D] [A7] [D]

{c: Bridge / Strophe}
# wie oben

{c: Outro}
[D] [C] [G] [D]
# sehr oft wiederholen, dann ausblenden`,
}

export default song
