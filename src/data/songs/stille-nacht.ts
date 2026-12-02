import type { Song } from '../../types'

const song: Song = {
  id: 'stille-nacht',
  title: 'Stille Nacht, heilige Nacht',
  artist: 'Franz Xaver Gruber (Musik) · Joseph Mohr (Text), 1818',
  difficulty: 'beginner',
  type: 'chords',
  genre: ['Weihnachten'],
  album: 'Weihnachtslied (Oberndorf, 1818)',
  year: 1818,
  vocalRange: ['C4', 'E5'],
  key: 'C',
  timeSignature: '6/8',
  tempo: 50,
  notes: 'Sanftes Zupfen im 6/8-Takt: Bass – G – H – e – H – G (Tempo in punktierten Vierteln). Nur C, F und G7 – auf saubere Wechsel F → C achten.',
  source: `# Picking pro Takt: Bass – G – H – e – H – G

{c: Strophe 1}
[C]Stille Nacht, heilige Nacht!
[G7]Alles schläft, [C]einsam wacht
[F]Nur das traute, hoch[C]heilige Paar.
[F]Holder Knabe im [C]lockigen Haar,
[G7]Schlaf in himmlischer [C]Ruh!
Schlaf in [G7]himmlischer [C]Ruh!

{c: Strophe 2}
[C]Stille Nacht, heilige Nacht!
[G7]Hirten erst [C]kundgemacht,
[F]Durch der Engel Hal[C]leluja
[F]Tönt es laut von [C]fern und nah:
[G7]Christ, der Retter, ist [C]da!
Christ, der [G7]Retter, ist [C]da!

{c: Strophe 3}
[C]Stille Nacht, heilige Nacht!
[G7]Gottes Sohn, [C]o wie lacht
[F]Lieb aus deinem gött[C]lichen Mund,
[F]Da uns schlägt die [C]rettende Stund,
[G7]Christ, in deiner Ge[C]burt!
Christ, in [G7]deiner Ge[C]burt!`,
}

export default song
