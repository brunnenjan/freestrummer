import type { Song } from '../../types'

const song: Song = {
  id: 'am-brunnen-vor-dem-tore',
  title: 'Am Brunnen vor dem Tore (Der Lindenbaum)',
  artist: 'Wilhelm Müller (Text) · Franz Schubert (1827), Volksliedfassung nach Friedrich Silcher',
  difficulty: 'intermediate',
  type: 'chords',
  key: 'D',
  timeSignature: '3/4',
  tempo: 84,
  genre: ['Volkslied', 'Klassik'],
  album: 'Winterreise (1827)',
  year: 1827,
  vocalRange: ['A3', 'D5'],
  notes: 'Ruhiges Zupfen im Dreiertakt: Bass – G – H/e (oder Walzer-Anschlag Bass – Ab – Ab). Griffe D, A7, G, Em, E7. Herausforderung: der Zwischendominant-Akkord E7 → A7 und die lange, gebundene Gesangslinie.',
  source: `# Picking: Bass – G – H/e im Dreiertakt

{c: Strophe 1}
Am [D]Brunnen vor dem [A7]Tore,
Da [D]steht ein [G]Linden[D]baum; [A7]
Ich [D]träumt in seinem [A7]Schatten
So [D]manchen [G]süßen [D]Traum.
Ich [D]schnitt in seine [Em]Rinde
So [E7]manches liebe [A7]Wort;
Es [D]zog in Freud und [G]Leide
Zu [D]ihm mich [A7]immer [D]fort.

{c: Strophe 2}
Ich [D]musst auch heute [A7]wandern
Vor[D]bei in [G]tiefer [D]Nacht, [A7]
Da [D]hab ich noch im [A7]Dunkel
Die [D]Augen [G]zuge[D]macht.
Und [D]seine Zweige [Em]rauschten,
Als [E7]riefen sie mir [A7]zu:
Komm [D]her zu mir, Ge[G]selle,
Hier [D]findst du [A7]deine [D]Ruh!

{c: Strophe 3}
Die [D]kalten Winde [A7]bliesen
Mir [D]grad ins [G]Ange[D]sicht, [A7]
Der [D]Hut flog mir vom [A7]Kopfe,
Ich [D]wendete [G]mich [D]nicht.
Nun [D]bin ich manche [Em]Stunde
Ent[E7]fernt von jenem [A7]Ort,
Und [D]immer hör ich's [G]rauschen:
Du [D]fändest [A7]Ruhe [D]dort!`,
}

export default song
