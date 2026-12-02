import type { Song } from '../../types'

const song: Song = {
  id: 'kommt-ein-vogel',
  title: 'Kommt ein Vogel geflogen',
  artist: 'Volkslied (Deutschland, 19. Jh.)',
  difficulty: 'beginner',
  type: 'chords',
  genre: ['Volkslied', 'Kinderlied'],
  album: 'Volksweise (Deutschland)',
  vocalRange: ['C4', 'A4'],
  key: 'C',
  timeSignature: '3/4',
  tempo: 104,
  notes: 'Walzer: Bass – Akkord – Akkord. Einsteigerfreundlich mit C, C7, F und G7.',
  source: `{c: Strophe 1}
[C]Kommt ein Vogel ge[G7]flogen,
setzt sich nieder auf mein' [C]Fuß,
hat ein [C7]Zettel im [F]Schnabel,
von der [C]Mutter [G7]einen [C]Gruß.

{c: Strophe 2}
[C]Lieber Vogel, flieg [G7]weiter,
nimm ein' Gruß mit und ein' [C]Kuss,
denn ich [C7]kann dich nicht be[F]gleiten,
weil ich [C]hier [G7]bleiben [C]muss.`,
}

export default song
