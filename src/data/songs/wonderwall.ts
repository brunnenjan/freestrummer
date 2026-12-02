import type { Song } from '../../types'

const song: Song = {
  id: 'wonderwall',
  title: 'Wonderwall',
  artist: 'Oasis (Text/Musik: Noel Gallagher)',
  difficulty: 'intermediate',
  type: 'chords',
  vocalRange: ['B2', 'D4'],
  chordsOnly: true,
  genre: ['Rock', 'Indie'],
  album: "(What's the Story) Morning Glory? (1995)",
  year: 1995,
  key: 'Em',
  capo: 2,
  timeSignature: '4/4',
  tempo: 87,
  group: 'wonderwall',
  version: 'Original-Akkorde',
  notes: 'Mit Kapodaster im 2. Bund; Griffe Em7, G, Dsus4 und A7sus4 – Ring- und kleiner Finger bleiben auf der H- und e-Saite im 3. Bund liegen. Anschlag durchgehend Sechzehntel mit vielen Synkopen, schwierig ist vor allem der gleichmäßige, treibende Groove.',
  source: `# Kapo 2 · Griffe klingen einen Ganzton höher (F#m)
# Anschlag (Sechzehntel-Feeling): ↓ ↓ ↑ ↓ ↑ ↓ ↑ ↑ ↓ ↑ – mit Synkopen

{c: Intro}
[Em7] [G] [Dsus4] [A7sus4]
# 4× spielen

{c: Strophe}
[Em7] [G] [Dsus4] [A7sus4]
# 4× spielen

{c: Pre-Chorus}
[Cadd9] [Dsus4] [Em7]
[Cadd9] [Dsus4] [Em7]
[Cadd9] [Dsus4] [Em7]
[Cadd9] [Dsus4] [A7sus4]

{c: Refrain}
[Cadd9] [Em7] [G] [Em7]
[Cadd9] [Em7] [G] [Em7]
[Cadd9] [Em7] [G] [Em7]
[Cadd9] [Em7] [G] [Em7]

{c: Zwischenspiel}
[Em7] [G] [Dsus4] [A7sus4]
# 2× spielen

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Outro}
[Cadd9] [Em7] [G] [Em7]
# mehrmals wiederholen, auf [Em7] enden`,
}

export default song
