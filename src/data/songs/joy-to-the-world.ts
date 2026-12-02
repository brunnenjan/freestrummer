import type { Song } from '../../types'

const song: Song = {
  id: 'joy-to-the-world',
  title: 'Joy to the World',
  artist: 'Isaac Watts (Text, 1719) · Lowell Mason (Musik, 1839)',
  difficulty: 'intermediate',
  type: 'chords',
  key: 'D',
  timeSignature: '2/4',
  tempo: 100,
  genre: ['Weihnachten', 'Gospel & Spiritual'],
  album: 'The Psalms of David Imitated (1719)',
  year: 1839,
  vocalRange: ['D4', 'D5'],
  notes: 'Festlicher Anschlag: kräftiger Abschlag auf jeden Schlag, in den Wiederholungen etwas leiser. Griffe D, G, A, A7, Em. Herausforderung: schnelle Akkordwechsel in der ersten Zeile (fast ein Akkord pro Silbe) und die Wiederholungszeilen am Strophenende.',
  source: `# Kräftiger Abschlag auf jeden Schlag

{c: Strophe 1}
[D]Joy to the [G]world! [A]the Lord is [D]come;
Let earth re[G]ceive her [A]King; [D]
Let every heart prepare Him room,
And heaven and nature sing,
And [A7]heaven and nature [D]sing,
And [G]heaven, and [D]heaven, and [A7]nature [D]sing.

{c: Strophe 2}
[D]Joy to the [G]earth! [A]the Saviour [D]reigns;
Let men their [G]songs em[A]ploy; [D]
While fields and floods, rocks, hills and plains
Repeat the sounding joy,
Re[A7]peat the sounding [D]joy,
Re[G]peat, re[D]peat the [A7]sounding [D]joy.

{c: Strophe 3}
[D]No more let [G]sins [A]and sorrows [D]grow,
Nor thorns in[G]fest the [A]ground; [D]
He comes to make His blessings flow
Far as the curse is found,
Far [A7]as the curse is [D]found,
Far [G]as, far [D]as the [A7]curse is [D]found.

{c: Strophe 4}
[D]He rules the [G]world [A]with truth and [D]grace,
And makes the [G]nations [A]prove [D]
The glories of His righteousness,
And wonders of His love,
And [A7]wonders of His [D]love,
And [G]wonders, [D]wonders [A7]of His [D]love.`,
}

export default song
