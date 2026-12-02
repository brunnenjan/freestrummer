import type { Song } from '../../types'

const song: Song = {
  id: 'stand-by-me',
  title: 'Stand by Me',
  artist: 'Ben E. King (Text/Musik: Ben E. King, Jerry Leiber, Mike Stoller)',
  difficulty: 'intermediate',
  type: 'chords',
  vocalRange: ['E3', 'F#4'],
  chordsOnly: true,
  genre: ['Soul & Blues', 'Pop'],
  album: 'Single',
  year: 1961,
  key: 'A',
  timeSignature: '4/4',
  tempo: 118,
  group: 'stand-by-me',
  version: 'Original-Akkorde',
  notes: 'Originaltonart A mit dem bekannten Kadenz-Schema A – F#m – D – E, je zwei Takte pro Akkord. Gespielt mit lockerem Achtel-Anschlag und Betonung auf 2 und 4; schwierig ist der F#m-Barré im Tempo.',
  source: `# Je zwei Takte pro Akkord
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑ (Betonung auf 2 und 4)

{c: Intro}
[A] [A] [F#m] [F#m]
[D] [E] [A] [A]

{c: Strophe}
[A] [A] [F#m] [F#m]
[D] [E] [A] [A]
# 2× spielen

{c: Refrain}
[A] [A] [F#m] [F#m]
[D] [E] [A] [A]
# 2× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Instrumental}
[A] [A] [F#m] [F#m]
[D] [E] [A] [A]
# 2× spielen

{c: Refrain / Outro}
[A] [A] [F#m] [F#m]
[D] [E] [A] [A]
# wiederholen und ausblenden`,
}

export default song
