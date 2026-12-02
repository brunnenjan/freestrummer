import type { Song } from '../../types'

const song: Song = {
  id: 'shell-be-coming-round-the-mountain',
  title: "She'll Be Coming 'Round the Mountain",
  artist: 'Traditionell (USA, um 1900)',
  difficulty: 'beginner',
  type: 'chords',
  key: 'G',
  timeSignature: '4/4',
  tempo: 120,
  genre: ['Folk', 'Kinderlied'],
  album: 'The American Songbag (1927)',
  year: 1927,
  vocalRange: ['D4', 'D5'],
  notes: 'Flotter Country-Anschlag: Bass – Ab – Bass – Ab (Wechselbass). Nur G, D7 und C. Herausforderung: das Tempo halten und die Wechsel genau auf dem Zeilenende vorbereiten.',
  source: `# Wechselbass: Grundton – Akkord – Quinte – Akkord

{c: Strophe 1}
She'll be [G]coming round the mountain when she comes,
She'll be coming round the mountain when she [D7]comes,
She'll be [G]coming round the mountain,
She'll be [C]coming round the mountain,
She'll be [D7]coming round the mountain when she [G]comes.

{c: Strophe 2}
She'll be [G]driving six white horses when she comes,
She'll be driving six white horses when she [D7]comes,
She'll be [G]driving six white horses,
She'll be [C]driving six white horses,
She'll be [D7]driving six white horses when she [G]comes.

{c: Strophe 3}
Oh, we'll [G]all go out to meet her when she comes,
Oh, we'll all go out to meet her when she [D7]comes,
Oh, we'll [G]all go out to meet her,
Oh, we'll [C]all go out to meet her,
Oh, we'll [D7]all go out to meet her when she [G]comes.`,
}

export default song
