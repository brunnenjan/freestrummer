import type { Song } from '../../types'

const song: Song = {
  id: 'a-horse-with-no-name',
  title: 'A Horse with No Name',
  artist: 'America (Text/Musik: Dewey Bunnell)',
  difficulty: 'beginner',
  type: 'chords',
  chordsOnly: true,
  genre: ['Folk', 'Rock'],
  album: 'America',
  year: 1971,
  key: 'Em',
  timeSignature: '4/4',
  tempo: 123,
  notes: 'Nur zwei Griffe im Wechsel, je ein Takt: Em und D6add9/F# (wichtig ist der F#-Bass im 2. Bund der tiefen E-Saite, dazu viele leere Saiten). Anschlag in Sechzehnteln ↓ ↓ ↑ ↑ ↓ ↑ ↓ ↑, die Kunst liegt im gleichmäßigen, hypnotischen Groove.',
  source: `# Ein Akkord pro Takt – der ganze Song
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑ ↓ ↑

{c: Intro}
[Em] [D6add9/F#] [Em] [D6add9/F#]

{c: Strophe}
[Em] [D6add9/F#] [Em] [D6add9/F#]
# 4× spielen

{c: Refrain}
[Em] [D6add9/F#] [Em] [D6add9/F#]
# 4× spielen

{c: Instrumental}
[Em] [D6add9/F#] [Em] [D6add9/F#]
# 4× spielen

{c: Weitere Strophen / Refrains}
# wie oben

{c: Outro}
[Em] [D6add9/F#]
# wiederholen und ausblenden`,
}

export default song
