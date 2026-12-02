import type { Song } from '../../types'

const song: Song = {
  id: 'die-gedanken-sind-frei',
  title: 'Die Gedanken sind frei',
  artist: 'Volkslied (Deutschland, um 1780/1810)',
  difficulty: 'beginner',
  type: 'chords',
  genre: ['Volkslied'],
  album: 'Lieder der Brienzer Mädchen (um 1810)',
  year: 1810,
  vocalRange: ['D4', 'E5'],
  key: 'G',
  timeSignature: '3/4',
  tempo: 120,
  notes: 'Walzer-Anschlag: Bass – Ab – Ab (1 – 2 – 3). Nur G, C, D und D7 – die Wechsel kommen schnell, also früh umgreifen.',
  source: `# Anschlag: Bass auf 1, Akkord auf 2 und 3

{c: Strophe 1}
Die Ge[G]danken sind [D7]frei,
wer [G]kann sie er[D]ra[G]ten?
Sie [G]fliegen vor[D7]bei
wie [G]nächtliche [D]Schat[G]ten.
Kein [C]Mensch kann sie [G]wissen,
kein [D7]Jäger er[G]schießen
mit [C]Pulver und [G]Blei:
Die Ge[D7]danken sind [G]frei!

{c: Strophe 2}
Ich [G]denke, was ich [D7]will
und [G]was mich be[D]glü[G]cket,
doch [G]alles in der [D7]Still'
und [G]wie es sich [D]schi[G]cket.
Mein [C]Wunsch und Be[G]gehren
kann [D7]niemand ver[G]wehren,
es [C]bleibet da[G]bei:
Die Ge[D7]danken sind [G]frei!`,
}

export default song
