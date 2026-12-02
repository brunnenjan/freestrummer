import type { Song } from '../../types'

const song: Song = {
  id: 'wellerman',
  title: 'Soon May the Wellerman Come',
  artist: 'Traditionell (Neuseeland, Walfänger-Lied, 19. Jh.)',
  difficulty: 'beginner',
  type: 'chords',
  key: 'Am',
  timeSignature: '4/4',
  tempo: 100,
  genre: ['Shanty', 'Folk'],
  album: 'Volksweise',
  year: 1870,
  vocalRange: ['E4', 'F5'],
  notes: 'Stampfender Shanty-Rhythmus: kräftiger Abschlag auf 1 und 3, Dämpfen (Chuck) auf 2 und 4. Griffe Am, Dm, F, C, E. Herausforderung: den Puls stur durchhalten – der Gesang trägt, die Gitarre ist das Fußstampfen.',
  source: `# Ab (Bass) – Chuck – Ab (Bass) – Chuck

{c: Strophe 1}
There [Am]once was a ship that put to sea,
The [Dm]name of the ship was the [Am]Billy of Tea;
The [Am]winds blew up, her bow dipped down,
O [E]blow, my bully boys, [Am]blow.

{soc}
[F]Soon may the [C]Wellerman come
To [Dm]bring us sugar and [Am]tea and rum;
[F]One day, when the [C]tonguin' is done,
We'll [E]take our leave and [Am]go.
{eoc}

{c: Strophe 2}
She'd [Am]not been two weeks from shore
When [Dm]down on her a [Am]right whale bore;
The [Am]captain called all hands and swore
He'd [E]take that whale in [Am]tow.

{c: Strophe 3}
Be[Am]fore the boat had hit the water,
The [Dm]whale's tail came up and [Am]caught her;
All [Am]hands to the side, harpooned and fought her,
When [E]she dived down [Am]low.`,
}

export default song
