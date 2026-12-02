import type { Song } from '../../types'

const song: Song = {
  id: 'ein-maennlein-steht-im-walde',
  title: 'Ein Männlein steht im Walde',
  artist: 'August Heinrich Hoffmann von Fallersleben (Text, 1843) · Volksweise',
  difficulty: 'beginner',
  type: 'chords',
  key: 'D',
  timeSignature: '4/4',
  tempo: 100,
  genre: ['Kinderlied', 'Volkslied'],
  album: 'Volksweise',
  year: 1843,
  vocalRange: ['D4', 'D5'],
  notes: 'Einfacher Anschlag: Ab – Ab – Ab Auf – Ab. Nur D, G und A7. Herausforderung: die Rätselfrage am Ende jeder Strophe ruhig ausklingen lassen – die Antwort ist die Hagebutte.',
  source: `# Anschlag pro Takt: Ab – Ab – Ab Auf – Ab

{c: Strophe 1}
Ein [D]Männlein steht im [A7]Walde
Ganz [D]still und stumm,
Es [D]hat von lauter [A7]Purpur
Ein [D]Mäntlein um.
Sagt, [G]wer mag das [D]Männlein sein,
Das da [A7]steht im Wald al[D]lein
Mit dem [G]purpur[D]roten [A7]Mäntel[D]ein?

{c: Strophe 2}
Das [D]Männlein steht im [A7]Walde
Auf [D]einem Bein
Und [D]hat auf seinem [A7]Haupte
Schwarz [D]Käpplein klein.
Sagt, [G]wer mag das [D]Männlein sein,
Das da [A7]steht im Wald al[D]lein
Mit dem [G]kleinen [D]schwarzen [A7]Käppe[D]lein?`,
}

export default song
