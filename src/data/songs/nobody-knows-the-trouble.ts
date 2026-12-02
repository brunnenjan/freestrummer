import type { Song } from '../../types'

const song: Song = {
  id: 'nobody-knows-the-trouble',
  title: "Nobody Knows the Trouble I've Seen",
  artist: 'Spiritual (USA, 19. Jh.)',
  difficulty: 'intermediate',
  type: 'chords',
  key: 'G',
  timeSignature: '4/4',
  tempo: 72,
  genre: ['Gospel & Spiritual', 'Blues'],
  album: 'Slave Songs of the United States (1867)',
  year: 1867,
  vocalRange: ['D4', 'D5'],
  notes: 'Langsam und getragen: Daumen schlägt den Bass auf 1 und 3, Finger zupfen die Akkorde auf 2 und 4. Griffe G, G7, C, Cm, Em, Am, D7. Herausforderung: der chromatische Weg C → Cm → G und das ausdrucksvolle, leicht verzögerte Timing.',
  source: `# Bass auf 1 und 3, Akkord auf 2 und 4

{soc}
[G]Nobody knows the [C]trouble I've [G]seen,
[Em]Nobody knows but [A7]Je[D7]sus;
[G]Nobody knows the [C]trouble I've [G]seen, [Em]
[Am]Glory, [D7]halle[G]lujah! [G7]
{eoc}

{c: Strophe 1}
[C]Sometimes I'm up, [Cm]sometimes I'm [G]down,
Oh, [Em]yes, [Am]Lord; [D7]
[G]Sometimes I'm almost [Em]to the [Am]ground,
Oh, [D7]yes, [G]Lord. [G7]

{c: Strophe 2}
[C]Although you see me [Cm]going 'long [G]so,
Oh, [Em]yes, [Am]Lord; [D7]
[G]I have my trials [Em]here be[Am]low,
Oh, [D7]yes, [G]Lord. [G7]`,
}

export default song
