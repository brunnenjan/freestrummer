import type { Song } from '../../types'

const song: Song = {
  id: 'shenandoah',
  title: 'Shenandoah',
  artist: 'Traditionell (USA, 19. Jh.)',
  difficulty: 'intermediate',
  type: 'chords',
  genre: ['Folk', 'Shanty'],
  album: 'Volksweise (USA)',
  vocalRange: ['D4', 'E5'],
  key: 'D',
  timeSignature: '4/4',
  tempo: 66,
  notes: 'Ruhiges Fingerpicking: Daumen im Wechselbass, Finger zupfen G – H – e. Herausforderung sind Bm (Barré) und die Basslinie D – D/F# – G.',
  source: `# Picking: Daumen auf 1 und 3, Finger auf 2 und 4
# D/F#: D-Griff, Daumen greift F# auf der tiefen E-Saite (2. Bund)

{c: Strophe 1}
Oh Shenan[D]doah, I [G]long to [D]see you,
A[Bm]way, you [G]rolling [D]ri[A7]ver.
Oh Shenan[D]doah, I [G]long to [D/F#]see [Em]you,
A[A7]way, I'm [D]bound a[Bm]way
'Cross the [Em]wide [A7]Mis[D]souri.

{c: Strophe 2}
Oh Shenan[D]doah, I [G]love your [D]daughter,
A[Bm]way, you [G]rolling [D]ri[A7]ver.
For her I'd [D]cross your [G]roaming [D/F#]wa[Em]ters,
A[A7]way, I'm [D]bound a[Bm]way
'Cross the [Em]wide [A7]Mis[D]souri.

{c: Schluss}
[D] [G] [D/F#] [Em] [A7] [D]`,
}

export default song
