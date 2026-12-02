import type { Song } from '../../types'

const song: Song = {
  id: 'muss-i-denn',
  title: 'Muss i denn zum Städtele hinaus',
  artist: 'Heinrich Wagner (Text, 1824) · Friedrich Silcher (1827) · Volkslied',
  difficulty: 'intermediate',
  type: 'chords',
  key: 'G',
  timeSignature: '2/4',
  tempo: 88,
  genre: ['Volkslied'],
  album: 'Volksweise',
  year: 1827,
  vocalRange: ['D4', 'E5'],
  notes: 'Marschartiger Wechselbass: Bass – Akkord – Quinte – Akkord. Griffe G, D7, C, Am. Herausforderung: der schwäbische Text mit den vielen Wiederholungen und der Mittelteil, der nach C ausweicht.',
  source: `# Wechselbass: Grundton – Akkord – Quinte – Akkord

{c: Strophe 1}
Muss i [G]denn, muss i denn
Zum [D7]Städtele hinaus, Städtele [G]hinaus,
Und du, mein Schatz, bleibst [D7]hier?
Wenn i [D7]komm, wenn i komm,
Wenn i [G]wiedrum komm, wiedrum [C]komm,
Kehr i [G]ei, mein Schatz, [D7]bei [G]dir.
Kann i [C]glei net allweil [G]bei dir sei,
Han i [D7]doch mei Freud an [G]dir;
Wenn i [D7]komm, wenn i komm,
Wenn i [G]wiedrum komm, wiedrum [C]komm,
Kehr i [G]ei, mein Schatz, [D7]bei [G]dir.

{c: Strophe 2}
Übers [G]Jahr, übers Jahr,
Wenn me [D7]Träubele schneid't, Träubele [G]schneid't,
Stell i hier mi wiedrum [D7]ei;
Bin i [D7]dann, bin i dann
Dein [G]Schätzele noch, Schätzele [C]noch,
So [G]soll die Hochzeit [D7]sei. [G]
Übers [C]Jahr, do ist mei [G]Zeit vorbei,
Do [D7]g'hör i mein und [G]dein;
Bin i [D7]dann, bin i dann
Dein [G]Schätzele noch, Schätzele [C]noch,
So [G]soll die Hochzeit [D7]sei. [G]`,
}

export default song
