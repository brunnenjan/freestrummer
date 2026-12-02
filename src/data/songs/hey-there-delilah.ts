import type { Song } from '../../types'

const song: Song = {
  id: 'hey-there-delilah',
  title: 'Hey There Delilah',
  artist: "Plain White T's (Text/Musik: Tom Higgenson)",
  difficulty: 'intermediate',
  type: 'chords',
  vocalRange: ['D3', 'F#4'],
  chordsOnly: true,
  genre: ['Pop', 'Indie'],
  album: 'All That We Needed',
  year: 2005,
  key: 'D',
  timeSignature: '4/4',
  tempo: 104,
  notes: 'Wird gezupft: Daumen auf den Bass, Finger im gleichmäßigen Muster auf G-, H- und e-Saite, durchgehend in Achteln. Schwierig sind die Barrégriffe F#m und Bm im fließenden Picking ohne Unterbrechung.',
  source: `# Picking: Bass – G – H – e – H – G – H – G pro Takt

{c: Intro}
[D] [F#m] [D] [F#m]

{c: Strophe}
[D] [F#m] [D] [F#m]
[Bm] [G] [A] [Bm]
[G] [A] [A] [Bm]
[G] [A] [A]

{c: Refrain}
[D] [Bm] [D] [Bm]
[D]

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[G] [A] [D] [Bm]
[G] [A] [D] [Bm]
[G] [A] [A]

{c: Strophe 3}
# wie Strophe 1

{c: Refrain / Outro}
[D] [Bm] [D] [Bm]
# 2× spielen, auf [D] enden`,
}

export default song
