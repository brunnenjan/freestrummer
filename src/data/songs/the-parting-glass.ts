import type { Song } from '../../types'

const song: Song = {
  id: 'the-parting-glass',
  title: 'The Parting Glass',
  artist: 'Traditionell (Irland / Schottland)',
  difficulty: 'intermediate',
  type: 'chords',
  key: 'G',
  timeSignature: '3/4',
  tempo: 72,
  genre: ['Irish & Celtic', 'Folk'],
  album: 'Volksweise',
  year: 1770,
  vocalRange: ['D4', 'E5'],
  notes: 'Ruhig zupfen oder sanfter Walzer-Anschlag (Bass – Ab – Ab); traditionell auch a cappella. Griffe G, C, D, Em, Am, Bm. Herausforderung: freie, atmende Phrasierung – die Akkorde folgen dem Gesang, nicht umgekehrt.',
  source: `# Frei und getragen, Akkorde nur andeuten

{c: Strophe 1}
Of [G]all the money that [C]e'er I [G]had,
I [Em]spent it in good [D]compa[G]ny,
And [G]all the harm that [C]e'er I've [G]done,
A[Em]las, it was to [D]none but [Em]me.
And [Em]all I've done for [Bm]want of [C]wit
To [G]memory now I [Am]can't re[D]call;
So [G]fill to me the [C]parting [G]glass,
Good [Em]night and [D]joy be with you [Em]all.

{c: Strophe 2}
Of [G]all the comrades that [C]e'er I [G]had,
They're [Em]sorry for my [D]going a[G]way,
And [G]all the sweethearts that [C]e'er I [G]had,
They'd [Em]wish me one more [D]day to [Em]stay.
But [Em]since it falls un[Bm]to my [C]lot
That [G]I should rise and [Am]you should [D]not,
I'll [G]gently rise and [C]softly [G]call,
Good [Em]night and [D]joy be with you [Em]all.`,
}

export default song
