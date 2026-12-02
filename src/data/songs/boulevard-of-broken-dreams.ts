import type { Song } from '../../types'

const song: Song = {
  id: 'boulevard-of-broken-dreams',
  title: 'Boulevard of Broken Dreams',
  artist: 'Green Day (Text: Billie Joe Armstrong, Musik: Green Day)',
  difficulty: 'intermediate',
  type: 'chords',
  chordsOnly: true,
  genre: ['Rock'],
  album: 'American Idiot',
  year: 2004,
  key: 'Em',
  capo: 1,
  timeSignature: '4/4',
  tempo: 83,
  notes: 'Mit Kapo im 1. Bund klingen Em, G, D und A in der Originaltonart Fm. Strophen mit gedämpftem Achtel-Anschlag, Refrain mit vollem ↓ ↓ ↑ ↑ ↓ ↑ – schwierig ist der Wechsel in die Refrain-Folge C – G – D – Em und die Dynamik.',
  source: `# Kapo 1 · ein Akkord pro Takt
# Anschlag: Strophe gedämpfte Achtel, Refrain ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[Em] [G] [D] [A]
# 2× spielen

{c: Strophe}
[Em] [G] [D] [A]
# 4× spielen

{c: Refrain}
[C] [G] [D] [Em]
# 2× spielen

{c: Zwischenspiel}
[Em] [G] [D] [A]
# 2× spielen

{c: Strophe 2 / Refrain}
# wie oben

{c: Bridge}
[C] [G] [D] [Em]
# 2× spielen

{c: Solo}
[Em] [G] [D] [A]
# 4× spielen

{c: Strophe 3 / Refrain}
# wie oben

{c: Outro}
[Em] [G] [D] [A]
# wiederholen, auf [Em] enden`,
}

export default song
