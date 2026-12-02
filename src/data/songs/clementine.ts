import type { Song } from '../../types'

const song: Song = {
  id: 'clementine',
  title: 'Oh My Darling, Clementine',
  artist: 'Traditionell (USA, 19. Jh.)',
  difficulty: 'beginner',
  type: 'chords',
  genre: ['Folk', 'Country'],
  album: 'Volksweise (USA)',
  year: 1884,
  vocalRange: ['D4', 'D5'],
  key: 'G',
  timeSignature: '3/4',
  tempo: 100,
  notes: 'Walzer-Anschlag: Bass – Ab – Ab (1 – 2 – 3). Nur G und D7 – ideal, um den Wechsel zwischen zwei Griffen zu festigen.',
  source: `# Anschlag: Bass auf 1, Akkord auf 2 und 3

{c: Strophe 1}
In a [G]cavern, in a canyon,
Exca[G]vating for a [D7]mine,
Dwelt a [D7]miner, forty-[G]niner,
And his [D7]daughter Clemen[G]tine.

{soc}
Oh my [G]darling, oh my darling,
Oh my [G]darling Clemen[D7]tine!
You are [D7]lost and gone for[G]ever,
Dreadful [D7]sorry, Clemen[G]tine.
{eoc}

{c: Strophe 2}
Light she [G]was and like a fairy,
And her [G]shoes were number [D7]nine,
Herring [D7]boxes, without [G]topses,
Sandals [D7]were for Clemen[G]tine.

{soc}
Oh my [G]darling, oh my darling,
Oh my [G]darling Clemen[D7]tine!
You are [D7]lost and gone for[G]ever,
Dreadful [D7]sorry, Clemen[G]tine.
{eoc}

{c: Strophe 3}
Drove she [G]ducklings to the water
Ev'ry [G]morning just at [D7]nine,
Hit her [D7]foot against a [G]splinter,
Fell in[D7]to the foaming [G]brine.

{soc}
Oh my [G]darling, oh my darling,
Oh my [G]darling Clemen[D7]tine!
You are [D7]lost and gone for[G]ever,
Dreadful [D7]sorry, Clemen[G]tine.
{eoc}`,
}

export default song
