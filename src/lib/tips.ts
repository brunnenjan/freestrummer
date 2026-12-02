// Automatische Einsteiger-Tipps für einen Song
import type { Song } from '../types'
import { isOpenShape, shapeFor, simplifyChord } from './chords'

export interface Tip {
  icon: string
  text: string
}

/** Griffe mit Barré oder ohne offene Form gelten als schwer */
export const isHardChord = (c: string) => !isOpenShape(c) || !!shapeFor(c)?.barre

export function songTips(song: Song, chords: string[], opts: { capoHint?: { capo: number } | null; known?: string[] } = {}): Tip[] {
  const tips: Tip[] = []
  const hard = chords.filter(isHardChord)
  const known = new Set(opts.known ?? [])
  const fresh = known.size ? chords.filter((c) => !known.has(c)) : []

  if (song.type === 'chords') {
    if (fresh.length && fresh.length <= 3) {
      tips.push({ icon: '🆕', text: `Neu für dich: ${fresh.join(', ')}. Übe diese Griffe zuerst einzeln – Griffbild antippen zum Anhören.` })
    }
    if (hard.length) {
      const simpler = hard.map((c) => [c, simplifyChord(c)]).filter(([a, b]) => a !== b && !isHardChord(b))
      tips.push({
        icon: '💪',
        text:
          `Schwierigere Griffe: ${hard.join(', ')}. ` +
          (opts.capoHint ? `Mit Kapo im ${opts.capoHint.capo}. Bund werden die Griffe leichter (siehe Vorschlag unten). ` : '') +
          (simpler.length ? `Oder „Akkorde vereinfachen“ (Taste S) – z. B. ${simpler.slice(0, 2).map(([a, b]) => `${a} → ${b}`).join(', ')}.` : ''),
      })
    }
    if (chords.length >= 2) {
      const pair = chords.slice(0, 2)
      tips.push({
        icon: '🔁',
        text: `Wechsel-Training: Spiele eine Minute lang nur ${pair[0]} ↔ ${pair[1]}, je ein Schlag pro Akkord. Zähle, wie viele Wechsel du schaffst – morgen schaffst du mehr.`,
      })
    }
    tips.push({
      icon: '🎸',
      text: 'Anschlag: Fang mit vier gleichmäßigen Abschlägen pro Takt an. Erst wenn die Wechsel sitzen, das Muster aus den Hinweisen dazunehmen.',
    })
  } else {
    tips.push({ icon: '🐢', text: 'Spiel den Tab im Player mit 50 % Tempo und „Zeile wiederholen“ – erst wenn eine Zeile sauber klingt, zur nächsten.' })
    tips.push({ icon: '✋', text: 'Fingerstyle: Daumen spielt die Basssaiten (E, A, D), Zeige-, Mittel- und Ringfinger die G-, H- und e-Saite.' })
  }

  if (song.tempo) {
    tips.push({ icon: '⏱', text: `Metronom (Taste M) zunächst auf etwa ${Math.max(40, Math.round((song.tempo * 0.65) / 5) * 5)} BPM stellen und langsam bis ${song.tempo} BPM steigern.` })
  }
  if (song.capo) {
    tips.push({ icon: '📎', text: `Kapo in den ${song.capo}. Bund – direkt hinter das Bundstäbchen, dann klingen die Saiten nicht gedämpft.` })
  }
  if (song.chordsOnly) {
    tips.push({ icon: '🎧', text: 'Hör dir den Song an und zähle mit: Die meisten Akkorde dauern einen oder zwei Takte. So findest du den Ablauf ohne Text.' })
  }
  return tips
}

export interface Guide {
  title: string
  points: string[]
}

export const BEGINNER_GUIDE: Guide[] = [
  {
    title: 'Bevor du anfängst',
    points: [
      'Stimme die Gitarre vor jedem Üben – mit dem Stimmgerät hier in der App (E-A-D-G-H-e).',
      'Sitz aufrecht, die Gitarre liegt auf dem rechten Oberschenkel (Linkshänder: links), der Hals zeigt leicht nach oben.',
      'Der Daumen der Greifhand liegt hinter dem Hals, etwa in Höhe des Mittelfingers – nicht über den Hals klammern.',
    ],
  },
  {
    title: 'Griffbilder lesen',
    points: [
      'Senkrechte Linien sind die Saiten, links die tiefe E-Saite, rechts die hohe e-Saite. Waagerechte Linien sind die Bundstäbchen.',
      'Punkte zeigen, wo du drückst. ○ heißt: Saite offen spielen, × heißt: Saite nicht anschlagen.',
      'Drück knapp hinter dem Bundstäbchen und mit den Fingerkuppen – so klingt der Ton sauber, auch ohne viel Kraft.',
    ],
  },
  {
    title: 'Die ersten Akkorde',
    points: [
      'Starte mit Em, Am, C, G und D – damit kannst du hunderte Songs begleiten.',
      'Viele Einsteiger-Songs in Saitenblatt brauchen nur drei oder vier dieser Griffe. Filter „Mit meinen Akkorden spielbar“ in der Suche zeigt sie dir.',
      'F und Bm sind Barré-Griffe und am Anfang schwer. Nutze „Akkorde vereinfachen“ (Taste S) oder einen Kapo, bis sie sitzen.',
    ],
  },
  {
    title: 'Akkordwechsel üben',
    points: [
      'Eine-Minute-Übung: Zwei Akkorde, eine Minute, so viele saubere Wechsel wie möglich. Täglich wiederholen, Zahl notieren.',
      'Bewege alle Finger gleichzeitig, nicht nacheinander. Finger, die in beiden Akkorden gleich liegen, bleiben einfach liegen.',
      'Lieber langsam und im Takt als schnell mit Pausen: Der rechte Arm schlägt weiter, auch wenn die linke Hand noch nicht ganz fertig ist.',
    ],
  },
  {
    title: 'Rhythmus & Anschlag',
    points: [
      'Beginne mit vier Abschlägen pro Takt (↓ ↓ ↓ ↓), zähle laut „1 – 2 – 3 – 4“.',
      'Das Standardmuster für viele Pop-Songs: ↓ ↓↑ ↑↓↑ – der Arm bewegt sich dabei durchgehend auf und ab, auch wenn er die Saiten nicht trifft.',
      'Das Metronom in der Songansicht (Taste M) hilft, im Tempo zu bleiben. Starte bei 60–70 % des Song-Tempos.',
    ],
  },
  {
    title: 'Singen & Spielen',
    points: [
      'Erst die Akkorde automatisieren, dann summen, dann singen.',
      'Unter „Zum Singen“ legst du deine Stimmlage fest – Saitenblatt stellt Songs automatisch in eine Tonart, die zu deiner Stimme passt.',
      'Passt die Tonart nicht, transponiere mit der Tonart-Auswahl in der Songansicht – oder setze einen Kapo, dann bleiben die Griffe gleich.',
    ],
  },
  {
    title: 'Üben, das funktioniert',
    points: [
      'Lieber jeden Tag 15 Minuten als einmal pro Woche zwei Stunden.',
      'Fingerkuppen tun die ersten zwei Wochen weh – das ist normal und vergeht, sobald sich Hornhaut bildet.',
      'Markiere Songs mit „Übe ich“ und „Kann ich“ – unter „Für dich“ bekommst du dann passende nächste Songs vorgeschlagen.',
    ],
  },
]
