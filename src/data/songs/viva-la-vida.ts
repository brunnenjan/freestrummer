import type { Song } from '../../types'

const song: Song = {
  id: 'viva-la-vida',
  title: 'Viva la Vida',
  artist: 'Coldplay',
  difficulty: 'beginner',
  type: 'chords',
  chordsOnly: true,
  genre: ['Pop', 'Rock'],
  album: 'Viva la Vida or Death and All His Friends',
  year: 2008,
  key: 'C',
  capo: 1,
  timeSignature: '4/4',
  tempo: 138,
  notes: 'Mit Kapo im 1. Bund klingen C, D, G und Em einen Halbton höher (Originaltonart Ab-Dur/Fm). Gleichmäßige Achtel ↓ ↑ ↓ ↑ ↓ ↑ ↓ ↑ wie die Streicher im Original; knifflig ist nur das zügige Tempo und der B7-Griff im Refrain.',
  source: `# Kapo 1 · ein Akkord pro Takt
# Anschlag: gleichmäßige Achtel ↓ ↑ ↓ ↑ ↓ ↑ ↓ ↑

{c: Intro}
[C] [D] [G] [Em]
# 2× spielen

{c: Strophe}
[C] [D] [G] [Em]
# 4× spielen

{c: Refrain}
[C] [D] [G] [Em]
[C] [D] [G] [Em]
[C] [D] [G] [Em]
[C] [D] [B7] [Em]

{c: Zwischenspiel}
[C] [D] [G] [Em]
# 2× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[C] [D] [G] [Em]
# 4× spielen, nur Akzente auf der Eins

{c: Refrain / Outro}
[C] [D] [G] [Em]
[C] [D] [B7] [Em]
# Refrain 2× spielen, auf [C] enden`,
}

export default song
