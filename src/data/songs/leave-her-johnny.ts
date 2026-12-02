import type { Song } from '../../types'

const song: Song = {
  id: 'leave-her-johnny',
  title: 'Leave Her, Johnny',
  artist: 'Traditionell (Seemannslied, 19. Jh.)',
  difficulty: 'beginner',
  type: 'chords',
  key: 'G',
  timeSignature: '4/4',
  tempo: 80,
  genre: ['Shanty', 'Folk'],
  album: 'Volksweise',
  year: 1880,
  vocalRange: ['D4', 'D5'],
  notes: 'Schwerer, schleppender Shanty-Anschlag: Ab auf 1 und 3, leiser Auf dazwischen. Griffe G, C, D, Em. Herausforderung: Ruf und Antwort – Vorsänger singt die Zeilen, alle singen leave her mit.',
  source: `# Ruf (Vorsänger) und Antwort (alle)

{c: Strophe 1}
Oh, the [G]times are hard and the [C]wages [G]low,
[Em]Leave her, [D]Johnny, [G]leave her;
I'll [G]pack my bag and [C]go be[G]low,
It's [Em]time for [D]us to [G]leave her.

{soc}
[G]Leave her, Johnny, [C]leave [G]her!
Oh, [Em]leave her, [D]Johnny, [G]leave her!
For the [G]voyage is done and the [C]winds don't [G]blow,
And it's [Em]time for [D]us to [G]leave her.
{eoc}

{c: Strophe 2}
Oh, I [G]thought I heard the [C]Old Man [G]say,
[Em]Leave her, [D]Johnny, [G]leave her;
To[G]morrow ye will [C]get your [G]pay,
And it's [Em]time for [D]us to [G]leave her.

{c: Strophe 3}
Oh, the [G]rats have gone and [C]we the [G]crew,
[Em]Leave her, [D]Johnny, [G]leave her;
It's [G]time, by God, that [C]we went [G]too,
It's [Em]time for [D]us to [G]leave her.`,
}

export default song
