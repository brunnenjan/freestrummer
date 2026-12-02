import type { Song } from '../../types'

const song: Song = {
  id: 'hotel-california',
  title: 'Hotel California',
  artist: 'Eagles (Text/Musik: Don Felder, Don Henley, Glenn Frey)',
  difficulty: 'advanced',
  type: 'chords',
  chordsOnly: true,
  genre: ['Rock'],
  album: 'Hotel California',
  year: 1976,
  key: 'Bm',
  timeSignature: '4/4',
  tempo: 74,
  group: 'hotel-california',
  version: 'Original-Akkorde',
  notes: 'Originaltonart Bm ohne Kapo – fast alles Barrégriffe (Bm, F#, Em-Lage, G, D), ein Akkord pro Takt. Lockerer Sechzehntel-Anschlag mit Reggae-artigem Offbeat-Gefühl; die Herausforderung sind die vielen Barré-Wechsel im ruhigen Tempo.',
  source: `# Ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑ (locker, Offbeat betonen)

{c: Intro}
[Bm] [F#] [A] [E]
[G] [D] [Em] [F#]
# 2× spielen

{c: Strophe}
[Bm] [F#] [A] [E]
[G] [D] [Em] [F#]
# 2× spielen

{c: Refrain}
[G] [D] [F#] [Bm]
[G] [D] [Em] [F#]
# 2× spielen

{c: Strophe 2 / Refrain}
# wie oben (Strophe 2× durchspielen)

{c: Strophe 3}
[Bm] [F#] [A] [E]
[G] [D] [Em] [F#]
# 2× spielen

{c: Solo / Outro}
[Bm] [F#] [A] [E]
[G] [D] [Em] [F#]
# mehrmals wiederholen, ausblenden`,
}

export default song
