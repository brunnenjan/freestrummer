import type { Song } from '../../types'

const song: Song = {
  id: 'zombie',
  title: 'Zombie',
  artist: "The Cranberries (Text/Musik: Dolores O'Riordan)",
  difficulty: 'beginner',
  type: 'chords',
  chordsOnly: true,
  genre: ['Rock', 'Indie'],
  album: 'No Need to Argue',
  year: 1994,
  key: 'Em',
  timeSignature: '4/4',
  tempo: 84,
  notes: 'Der ganze Song läuft über dieselben vier Akkorde, je einer pro Takt; in den Strophen gedämpft, im Refrain kräftig mit ↓ ↓ ↑ ↑ ↓ ↑. Die Herausforderung ist die Dynamik zwischen leisen Strophen und lautem Refrain – D/F# mit dem Daumen greifen oder einfach D spielen.',
  source: `# Ein Akkord pro Takt
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[Em] [C] [G] [D/F#]
# 2× spielen

{c: Strophe}
[Em] [C] [G] [D/F#]
# 4× spielen, leise

{c: Pre-Chorus}
[Em] [C] [G] [D/F#]
# 2× spielen, langsam lauter werden

{c: Refrain}
[Em] [C] [G] [D/F#]
# 4× spielen, laut und verzerrt

{c: Zwischenspiel}
[Em] [C] [G] [D/F#]
# 2× spielen

{c: Strophe 2 / Pre-Chorus / Refrain}
# wie oben

{c: Outro}
[Em] [C] [G] [D/F#]
# wiederholen, auf [Em] enden`,
}

export default song
