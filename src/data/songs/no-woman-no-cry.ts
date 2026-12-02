import type { Song } from '../../types'

const song: Song = {
  id: 'no-woman-no-cry',
  title: 'No Woman, No Cry',
  artist: 'Bob Marley & The Wailers',
  difficulty: 'beginner',
  type: 'chords',
  vocalRange: ['E3', 'E4'],
  chordsOnly: true,
  genre: ['Reggae'],
  album: 'Live!',
  year: 1975,
  key: 'C',
  timeSignature: '4/4',
  tempo: 78,
  notes: 'Fast der ganze Song ist die Folge C – G – Am – F, je zwei Schläge pro Akkord. Reggae-Anschlag: nur kurze Offbeat-Upstrokes (x ↑ x ↑), danach sofort abdämpfen – das ist die eigentliche Übung.',
  source: `# Zwei Akkorde pro Takt
# Anschlag (Reggae-Offbeat): x ↑ x ↑  – Akkord kurz anreißen und abdämpfen

{c: Intro}
[C] [G] [Am] [F]
[C] [F] [C] [G]

{c: Refrain}
[C] [G] [Am] [F]
[C] [F] [C] [G]
# 2× spielen

{c: Strophe}
[C] [G] [Am] [F]
[C] [G] [Am] [F]
[C] [G] [Am] [F]
[C] [F] [C] [G]

{c: Mitsingteil}
[C] [G] [Am] [F]
# 4× spielen

{c: Refrain / Strophe 2}
# wie oben

{c: Outro}
[C] [G] [Am] [F]
[C] [F] [C] [G]
# Refrain 2×, auf [C] enden`,
}

export default song
