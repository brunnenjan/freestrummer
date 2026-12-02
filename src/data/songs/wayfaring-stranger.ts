import type { Song } from '../../types'

const song: Song = {
  id: 'wayfaring-stranger',
  title: 'Wayfaring Stranger',
  artist: 'Traditionell (USA, 19. Jh.)',
  difficulty: 'advanced',
  type: 'chords',
  genre: ['Gospel & Spiritual', 'Folk'],
  album: 'Volksweise (USA)',
  year: 1858,
  vocalRange: ['E4', 'E5'],
  key: 'Am',
  timeSignature: '3/4',
  tempo: 66,
  notes: 'Eigene Reharmonisierung mit chromatischer Linie (Am – Am(maj7) – Am7 – Am6) und einer Moll-II-V-I-Kadenz (Bm7b5 – E7b9 – Am). Fingerpicking oder sehr leichter Anschlag.',
  source: `{c: Strophe 1}
I [Am]am a poor [Am(maj7)]wayfaring [Am7]stranger, [Am6]
While [Dm]trav'ling [Dm7]through this world of [Am]woe; [E7]
Yet [Am]there's no [Am(maj7)]sickness, [Am7]toil nor [Am6]danger
In [Dm]that bright [E7]world to which I [Am]go.

{soc}
I'm [Fmaj7]going there to [C]see my [Cmaj7]father,
I'm [Fmaj7]going there no more to [E7]roam;
I'm [Am]only [Am(maj7)]going [Am7]over [Am6]Jordan,
I'm [Dm]only [Bm7b5]going [E7b9]over [Am]home.
{eoc}

{c: Strophe 2}
I [Am]know dark [Am(maj7)]clouds will [Am7]gather round [Am6]me,
I [Dm]know my [Dm7]way is rough and [Am]steep; [E7]
Yet [Am]beauteous [Am(maj7)]fields lie [Am7]just be[Am6]fore me,
Where [Dm]God's re[E7]deemed their vigils [Am]keep.

{soc}
I'm [Fmaj7]going there to [C]see my [Cmaj7]mother,
She [Fmaj7]said she'd meet me when I [E7]come;
I'm [Am]only [Am(maj7)]going [Am7]over [Am6]Jordan,
I'm [Dm]only [Bm7b5]going [E7b9]over [Am]home.
{eoc}`,
}

export default song
