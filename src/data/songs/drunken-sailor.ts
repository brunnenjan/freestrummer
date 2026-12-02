import type { Song } from '../../types'

const song: Song = {
  id: 'drunken-sailor',
  title: 'Drunken Sailor',
  artist: 'Seemannslied (traditionell)',
  difficulty: 'beginner',
  type: 'chords',
  genre: ['Shanty'],
  album: 'Volksweise (Seemannslied)',
  year: 1839,
  vocalRange: ['C4', 'A4'],
  key: 'Dm',
  timeSignature: '2/4',
  tempo: 108,
  notes: 'Kräftiger Wechselschlag: Ab – Ab – Auf pro Zählzeit, mit Betonung auf der 1. Nur Dm und C – der Wechsel muss im Tempo sitzen.',
  source: `# Anschlag pro Takt: Ab – Ab Auf (Betonung auf 1)

{c: Strophe 1}
[Dm]What shall we do with a drunken sailor,
[C]What shall we do with a drunken sailor,
[Dm]What shall we do with a drunken sailor,
[C]Earl-y in the [Dm]morning?

{soc}
[Dm]Way hay and up she rises,
[C]Way hay and up she rises,
[Dm]Way hay and up she rises,
[C]Earl-y in the [Dm]morning.
{eoc}

{c: Strophe 2}
[Dm]Put him in the long boat till he's sober,
[C]Put him in the long boat till he's sober,
[Dm]Put him in the long boat till he's sober,
[C]Earl-y in the [Dm]morning.

{soc}
[Dm]Way hay and up she rises,
[C]Way hay and up she rises,
[Dm]Way hay and up she rises,
[C]Earl-y in the [Dm]morning.
{eoc}

{c: Strophe 3}
[Dm]Shave his belly with a rusty razor,
[C]Shave his belly with a rusty razor,
[Dm]Shave his belly with a rusty razor,
[C]Earl-y in the [Dm]morning.

{soc}
[Dm]Way hay and up she rises,
[C]Way hay and up she rises,
[Dm]Way hay and up she rises,
[C]Earl-y in the [Dm]morning.
{eoc}`,
}

export default song
