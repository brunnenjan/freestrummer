import type { Song } from '../../types'

const song: Song = {
  id: 'das-wandern-ist-des-muellers-lust',
  title: 'Das Wandern ist des Müllers Lust',
  artist: 'Wilhelm Müller (Text, 1821) · Carl Friedrich Zöllner (Musik, 1844)',
  difficulty: 'beginner',
  type: 'chords',
  key: 'G',
  timeSignature: '4/4',
  tempo: 108,
  genre: ['Volkslied', 'Kinderlied'],
  album: 'Die schöne Müllerin (Gedichte, 1821)',
  year: 1844,
  vocalRange: ['D4', 'D5'],
  notes: 'Fröhlicher Wanderschritt: Wechselbass Bass – Ab – Bass – Ab. Griffe G, C, D7. Herausforderung: der Kehrvers das Wandern, das Wandern – gleichmäßig weiterlaufen, ohne zu beschleunigen.',
  source: `# Wechselbass: Bass – Ab – Bass – Ab

{c: Strophe 1}
Das [G]Wandern ist des [D7]Müllers [G]Lust,
Das [D7]Wan[G]dern!
Das [G]muss ein schlechter [C]Müller sein,
Dem [G]niemals fiel das [D7]Wandern ein,
Das [G]Wandern, das [C]Wandern, das [D7]Wan[G]dern.

{c: Strophe 2}
Vom [G]Wasser haben [D7]wir's ge[G]lernt,
Vom [D7]Was[G]ser!
Das [G]hat nicht Ruh bei [C]Tag und Nacht,
Ist [G]stets auf Wander[D7]schaft bedacht,
Das [G]Wasser, das [C]Wasser, das [D7]Was[G]ser.

{c: Strophe 3}
Das [G]sehn wir auch den [D7]Rädern [G]ab,
Den [D7]Rä[G]dern!
Die [G]gar nicht gerne [C]stille stehn,
Die [G]sich mein Tag nicht [D7]müde drehn,
Die [G]Räder, die [C]Räder, die [D7]Rä[G]der.

{c: Strophe 4}
Die [G]Steine selbst, so [D7]schwer sie [G]sind,
Die [D7]Stei[G]ne!
Sie [G]tanzen mit den [C]muntern Reihn
Und [G]wollen gar noch [D7]schneller sein,
Die [G]Steine, die [C]Steine, die [D7]Stei[G]ne.`,
}

export default song
