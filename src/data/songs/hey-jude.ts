import type { Song } from '../../types'

const song: Song = {
  id: 'hey-jude',
  title: 'Hey Jude',
  artist: 'The Beatles (Text/Musik: Lennon/McCartney)',
  difficulty: 'intermediate',
  type: 'chords',
  chordsOnly: true,
  genre: ['Pop', 'Rock'],
  album: 'Single',
  year: 1968,
  key: 'F',
  timeSignature: '4/4',
  tempo: 74,
  group: 'hey-jude',
  version: 'Original-Akkorde',
  notes: 'Originaltonart F mit F-, Bb- und Gm-Barré; ruhiger Anschlag ↓ ↓ ↑ ↑ ↓ ↑, im langen Schlussteil kräftiger. Schwierig sind die Barré-Wechsel in der Bridge mit dem absteigenden Bass Bb – Bb/A – Gm.',
  source: `# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Strophe}
[F] [C] [C7] [F]
[Bb] [F] [C7] [F]
# 2× spielen

{c: Bridge}
[F7] [Bb] [Bb/A] [Gm] [C7] [F]
[F7] [Bb] [Bb/A] [Gm] [C7] [F]
[C7]

{c: Strophe 3}
[F] [C] [C7] [F]
[Bb] [F] [C7] [F]

{c: Bridge 2}
[F7] [Bb] [Bb/A] [Gm] [C7] [F]
[F7] [Bb] [Bb/A] [Gm] [C7] [F]
[C7]

{c: Strophe 4}
[F] [C] [C7] [F]
[Bb] [F] [C7] [F]

{c: Outro}
[F] [Eb] [Bb] [F]
# sehr oft wiederholen, immer kräftiger, dann ausblenden`,
}

export default song
