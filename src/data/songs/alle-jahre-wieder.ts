import type { Song } from '../../types'

const song: Song = {
  id: 'alle-jahre-wieder',
  title: 'Alle Jahre wieder',
  artist: 'Wilhelm Hey (Text, 1837) · Friedrich Silcher (Musik, 1842)',
  difficulty: 'beginner',
  type: 'chords',
  key: 'G',
  timeSignature: '4/4',
  tempo: 76,
  genre: ['Weihnachten', 'Kinderlied'],
  album: 'Volksweise',
  year: 1842,
  vocalRange: ['D4', 'D5'],
  notes: 'Sanftes Zupfen: Bass – G – H – G pro halbe Note. Nur G, C, D, D7 – ideal für Einsteiger. Herausforderung: gleichmäßiger, ruhiger Puls ohne Eile.',
  source: `# Picking: Bass – G – H – G

{c: Strophe 1}
[G]Alle Jahre [C]wieder
[D7]Kommt das Christus[G]kind
[G]Auf die Erde [C]nieder,
[G]Wo wir [D7]Menschen [G]sind.

{c: Strophe 2}
[G]Kehrt mit seinem [C]Segen
[D7]Ein in jedes [G]Haus,
[G]Geht auf allen [C]Wegen
[G]Mit uns [D7]ein und [G]aus.

{c: Strophe 3}
[G]Ist auch mir zur [C]Seite
[D7]Still und uner[G]kannt,
[G]Dass es treu mich [C]leite
[G]An der [D7]lieben [G]Hand.`,
}

export default song
