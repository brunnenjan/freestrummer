import type { Song } from '../../types'

const song: Song = {
  id: 'kanon-in-d',
  title: 'Kanon in D',
  artist: 'Johann Pachelbel (um 1680)',
  difficulty: 'intermediate',
  type: 'chords',
  genre: ['Klassik'],
  album: 'Kanon und Gigue in D-Dur',
  year: 1680,
  key: 'D',
  timeSignature: '4/4',
  tempo: 60,
  notes: 'Instrumental: zwei Akkorde pro Takt, gezupft als Arpeggio Bass – G – H – e. Herausforderung sind Bm und F#m (Barré) sowie die Durchgangsbässe A/C#, F#m/A und D/F#.',
  source: `# Instrumental – zwei Akkorde pro Takt (je zwei Zählzeiten)
# Picking pro Akkord: Bass (Daumen) – G (i) – H (m) – e (a)

{c: Grundmuster}
[D] [A] [Bm] [F#m] [G] [D] [G] [A]
[D] [A] [Bm] [F#m] [G] [D] [G] [A]

{c: Variation mit Durchgangsbässen}
# Bass läuft stufenweise abwärts: D – C# – H – A – G – F# – G – A
# A/C#: A-Griff, C# mit dem Daumen oder Ringfinger auf der A-Saite (4. Bund)
# F#m/A: F#m ohne Barré, leere A-Saite als Bass · D/F#: F# auf der tiefen E-Saite (2. Bund)
[D] [A/C#] [Bm] [F#m/A] [G] [D/F#] [G] [A]
[D] [A/C#] [Bm] [F#m/A] [G] [D/F#] [G] [A]

{c: Variation mit Achtel-Picking}
# Jetzt Achtel: Bass – G – H – e – H – G – H – G pro Akkord (doppeltes Tempo im Gefühl)
[D] [A/C#] [Bm] [F#m/A] [G] [D/F#] [G] [A]
[D] [A] [Bm] [F#m] [G] [D] [G] [A]

{c: Schluss}
# Langsamer werden, letzter Akkord als langsames Arpeggio ausklingen lassen
[G] [D/F#] [Em] [A] [D]`,
}

export default song
