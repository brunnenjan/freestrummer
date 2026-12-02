import type { Song } from '../../types'

const song: Song = {
  id: 'someone-like-you',
  title: 'Someone Like You',
  artist: 'Adele (Text/Musik: Adele Adkins, Dan Wilson)',
  difficulty: 'intermediate',
  type: 'chords',
  vocalRange: ['F#3', 'D5'],
  chordsOnly: true,
  genre: ['Pop', 'Singer-Songwriter'],
  album: '21',
  year: 2011,
  key: 'G',
  capo: 2,
  timeSignature: '4/4',
  tempo: 67,
  notes: 'Mit Kapo im 2. Bund und G-Griffen (klingt in A); das Klavier-Arpeggio lässt sich gut als gleichmäßiges Achtel-Picking Bass – G – H – e – H – G umsetzen. Knifflig sind der Bm-Barré und das Halten des ruhigen, gleichmäßigen Pickings ohne zu eilen.',
  source: `# Kapo 2 · ein Akkord pro Takt
# Picking in Achteln: Bass – G – H – e – H – G – H – G

{c: Intro}
[G] [Bm] [Em] [C]
# 2× spielen

{c: Strophe}
[G] [Bm] [Em] [C]
# 4× spielen

{c: Pre-Chorus}
[D] [Em] [C] [C]
[D] [Em] [C] [D]

{c: Refrain}
[G] [D] [Em] [C]
[G] [D] [Em] [C]
[G] [D] [Em] [C]
[G] [D] [Em] [C]

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Bridge}
[D] [D] [Em] [Em]
[C] [C] [D] [D]

{c: Refrain}
# 2× spielen, zuletzt sehr leise

{c: Outro}
[G] [D] [Em] [C]
[G]`,
}

export default song
