import type { Song } from '../../types'

const song: Song = {
  id: 'skye-boat-song',
  title: 'Skye Boat Song',
  artist: 'Sir Harold Boulton (Text, 1884) · Traditionell (Schottland)',
  difficulty: 'intermediate',
  type: 'chords',
  key: 'G',
  timeSignature: '3/4',
  tempo: 88,
  genre: ['Irish & Celtic', 'Folk'],
  album: 'Songs of the North (1884)',
  year: 1884,
  vocalRange: ['D4', 'E5'],
  notes: 'Wiegendes Arpeggio: Bass – G – H – e – H – G (wie eine Ruderbewegung). Refrain in G-Dur, Strophen in e-Moll. Herausforderung: der Wechsel zwischen Dur-Refrain und Moll-Strophe mit Am, Em und B7.',
  source: `# Picking pro Takt: Bass – G – H – e – H – G

{soc}
[G]Speed, bonnie [C]boat, like a [G]bird on the wing,
[Em]Onward! the [Am]sailors [D]cry;
[G]Carry the [C]lad that's [G]born to be King
[Em]Over the [D]sea to [G]Skye.
{eoc}

{c: Strophe 1}
[Em]Loud the winds howl, [Am]loud the waves roar,
[Em]Thunderclaps [C]rend the [B7]air;
[Em]Baffled, our foes [Am]stand by the shore,
[Em]Follow they [B7]will not [Em]dare.

{c: Strophe 2}
[Em]Though the waves leap, [Am]soft shall ye sleep,
[Em]Ocean's a [C]royal [B7]bed.
[Em]Rocked in the deep, [Am]Flora will keep
[Em]Watch by your [B7]weary [Em]head.

{c: Strophe 3}
[Em]Many's the lad [Am]fought on that day,
[Em]Well the clay[C]more could [B7]wield,
[Em]When the night came, [Am]silently lay
[Em]Dead on Cul[B7]loden's [Em]field.

{c: Strophe 4}
[Em]Burned are our homes, [Am]exile and death
[Em]Scatter the [C]loyal [B7]men;
[Em]Yet ere the sword [Am]cool in the sheath
[Em]Charlie will [B7]come a[Em]gain.`,
}

export default song
