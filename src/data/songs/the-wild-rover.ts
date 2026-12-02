import type { Song } from '../../types'

const song: Song = {
  id: 'the-wild-rover',
  title: 'The Wild Rover',
  artist: 'Traditionell (Irland)',
  difficulty: 'beginner',
  type: 'chords',
  key: 'G',
  timeSignature: '3/4',
  tempo: 116,
  genre: ['Irish & Celtic', 'Folk'],
  album: 'Volksweise (Broadside-Ballade)',
  year: 1830,
  vocalRange: ['D4', 'D5'],
  notes: 'Pub-Walzer: Bass – Ab – Ab, kräftig. Griffe G, C, D, D7. Herausforderung: im Refrain bei no, nay, never kurz abstoppen (zwei Schläge Pause zum Klatschen) und sauber wieder einsetzen.',
  source: `# Walzer: Bass – Ab – Ab
# Im Refrain nach "never" zweimal klatschen (Pause)

{c: Strophe 1}
I've [G]been a wild rover for [C]many a [G]year,
And I've [G]spent all my [C]money on [D]whiskey and [G]beer,
But [G]now I'm returning with [C]gold in great [G]store,
And I [G]never will [C]play the wild [D7]rover no [G]more.

{soc}
And it's [D]no, nay, never, ([G]klatsch, klatsch)
No, nay, never, no [C]more,
Will I [G]play the wild [C]rover,
No [D7]never, no [G]more.
{eoc}

{c: Strophe 2}
I [G]went to an alehouse I [C]used to fre[G]quent,
And I [G]told the land[C]lady my [D]money was [G]spent.
I [G]asked her for credit, she [C]answered me [G]"Nay,
Such a [G]custom as [C]yours I could [D7]have any [G]day."

{c: Strophe 3}
I [G]took from my pocket ten [C]sovereigns [G]bright,
And the [G]landlady's [C]eyes opened [D]wide with de[G]light.
She said, [G]"I have whiskeys and [C]wines of the [G]best,
And the [G]words that I [C]spoke sure were [D7]only in [G]jest."

{c: Strophe 4}
I'll go [G]home to my parents, con[C]fess what I've [G]done,
And I'll [G]ask them to [C]pardon their [D]prodigal [G]son.
And [G]when they've caressed me as [C]oft-times be[G]fore,
Sure I [G]never will [C]play the wild [D7]rover no [G]more.`,
}

export default song
