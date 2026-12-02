// Akkord-Hilfsfunktionen: Transponieren und Griffbilder.

const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
// Gitarrenübliche Schreibweise (Eb, Ab, Bb statt D#, G#, A#)
const DISPLAY = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']

const PC: Record<string, number> = {
  C: 0, 'B#': 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, Fb: 4, F: 5, 'E#': 5,
  'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11, Cb: 11, H: 11,
}

export const CHORD_RE = /^([A-H])([#b]?)([^/\s]*)(?:\/([A-H][#b]?))?$/

export function isChord(token: string): boolean {
  const m = token.match(CHORD_RE)
  if (!m) return false
  // Suffix nur aus typischen Akkord-Zeichen
  return /^(m|maj|min|dim|aug|sus|add|M|\d|\+|-|°|ø|\(|\)|b|#)*$/.test(m[3])
}

function pcOf(root: string): number | undefined {
  return PC[root]
}

export function transposeNote(note: string, steps: number): string {
  const pc = pcOf(note)
  if (pc === undefined) return note
  return DISPLAY[(((pc + steps) % 12) + 12) % 12]
}

export function transposeChord(chord: string, steps: number): string {
  if (!steps) return chord
  const m = chord.match(CHORD_RE)
  if (!m) return chord
  const [, letter, acc, suffix, bass] = m
  const root = transposeNote(letter + acc, steps)
  return root + suffix + (bass ? '/' + transposeNote(bass, steps) : '')
}

/** Transponiert eine Tonart wie "Am" oder "G" */
export function transposeKey(key: string, steps: number): string {
  return transposeChord(key, steps)
}

// ---------- Griffbilder ----------

/** frets: tiefe E-Saite → hohe e-Saite; -1 = nicht anschlagen, 0 = leer */
export interface Shape {
  frets: number[]
  barre?: number
}

// Offene Griffe (eigene Auswahl gängiger Standardgriffe)
const OPEN: Record<string, Shape> = {
  C: { frets: [-1, 3, 2, 0, 1, 0] },
  C7: { frets: [-1, 3, 2, 3, 1, 0] },
  Cmaj7: { frets: [-1, 3, 2, 0, 0, 0] },
  D: { frets: [-1, -1, 0, 2, 3, 2] },
  D7: { frets: [-1, -1, 0, 2, 1, 2] },
  Dm: { frets: [-1, -1, 0, 2, 3, 1] },
  Dm7: { frets: [-1, -1, 0, 2, 1, 1] },
  Dsus4: { frets: [-1, -1, 0, 2, 3, 3] },
  D7sus4: { frets: [-1, -1, 0, 2, 1, 3] },
  'D6add9/F#': { frets: [2, 0, 0, 2, 0, 0] },
  Cadd9: { frets: [-1, 3, 2, 0, 3, 0] },
  A7sus4: { frets: [-1, 0, 2, 0, 3, 0] },
  Dsus2: { frets: [-1, -1, 0, 2, 3, 0] },
  E: { frets: [0, 2, 2, 1, 0, 0] },
  E7: { frets: [0, 2, 0, 1, 0, 0] },
  Em: { frets: [0, 2, 2, 0, 0, 0] },
  Em7: { frets: [0, 2, 0, 0, 0, 0] },
  E7b9: { frets: [0, 2, 0, 1, 0, 1] },
  Esus4: { frets: [0, 2, 2, 2, 0, 0] },
  F: { frets: [1, 3, 3, 2, 1, 1], barre: 1 },
  Fmaj7: { frets: [-1, -1, 3, 2, 1, 0] },
  G: { frets: [3, 2, 0, 0, 0, 3] },
  G7: { frets: [3, 2, 0, 0, 0, 1] },
  A: { frets: [-1, 0, 2, 2, 2, 0] },
  A7: { frets: [-1, 0, 2, 0, 2, 0] },
  Am: { frets: [-1, 0, 2, 2, 1, 0] },
  Am7: { frets: [-1, 0, 2, 0, 1, 0] },
  Am6: { frets: [-1, 0, 2, 2, 1, 2] },
  'Am(maj7)': { frets: [-1, 0, 2, 1, 1, 0] },
  Asus4: { frets: [-1, 0, 2, 2, 3, 0] },
  Asus2: { frets: [-1, 0, 2, 2, 0, 0] },
  B7: { frets: [-1, 2, 1, 2, 0, 2] },
  Bm: { frets: [-1, 2, 4, 4, 3, 2], barre: 2 },
  Bm7b5: { frets: [-1, 2, 3, 2, 3, -1] },
}

// Verschiebbare Barré-Formen relativ zum Grundton (E-Form: Grundton auf tiefer E-Saite, A-Form: auf A-Saite)
const E_FORM: Record<string, number[]> = {
  '': [0, 2, 2, 1, 0, 0],
  m: [0, 2, 2, 0, 0, 0],
  '7': [0, 2, 0, 1, 0, 0],
  m7: [0, 2, 0, 0, 0, 0],
  maj7: [0, -1, 1, 1, 0, -1],
  sus4: [0, 2, 2, 2, 0, 0],
  m6: [0, 2, 2, 0, 2, 0],
  'm(maj7)': [0, 2, 1, 0, 0, 0],
  '7b9': [0, 2, 0, 1, 0, 1],
}
const A_FORM: Record<string, number[]> = {
  '': [-1, 0, 2, 2, 2, 0],
  m: [-1, 0, 2, 2, 1, 0],
  '7': [-1, 0, 2, 0, 2, 0],
  m7: [-1, 0, 2, 0, 1, 0],
  maj7: [-1, 0, 2, 1, 2, 0],
  sus4: [-1, 0, 2, 2, 3, 0],
  sus2: [-1, 0, 2, 2, 0, 0],
  m6: [-1, 0, 2, 2, 1, 2],
  '6': [-1, 0, 2, 2, 2, 2],
  'm(maj7)': [-1, 0, 2, 1, 1, 0],
  m7b5: [-1, 0, 1, 0, 1, -1],
  '7b9': [-1, 0, 2, 3, 2, 3],
}

const SUFFIX_ALIAS: Record<string, string> = {
  min: 'm', '-': 'm', maj: '', M: '', M7: 'maj7', 'Δ': 'maj7', mmaj7: 'm(maj7)', ø: 'm7b5', 'm7-5': 'm7b5',
}

function normalize(chord: string): { root: string; suffix: string; pc: number } | null {
  const m = chord.match(CHORD_RE)
  if (!m) return null
  const root = m[1] === 'H' ? 'B' + m[2] : m[1] + m[2]
  const pc = pcOf(root)
  if (pc === undefined) return null
  const suffix = SUFFIX_ALIAS[m[3]] ?? m[3]
  return { root: DISPLAY[pc], suffix, pc }
}

function movable(form: number[], rootFret: number): Shape {
  return {
    frets: form.map((f) => (f < 0 ? -1 : f + rootFret)),
    barre: rootFret > 0 ? rootFret : undefined,
  }
}

/** Liefert ein Griffbild für einen Akkordnamen oder null, wenn keiner bekannt ist. */
export function shapeFor(chord: string): Shape | null {
  if (OPEN[chord]) return OPEN[chord] // feste Griffe inkl. Basston, z. B. D6add9/F#
  const n = normalize(chord)
  if (!n) return null
  // Enharmonische Schreibweisen für offene Griffe prüfen
  for (const name of [n.root + n.suffix, SHARP[n.pc] + n.suffix]) {
    if (OPEN[name]) return OPEN[name]
  }
  const e = E_FORM[n.suffix]
  const a = A_FORM[n.suffix]
  const rE = (n.pc - 4 + 12) % 12
  const rA = (n.pc - 9 + 12) % 12
  const candidates: Shape[] = []
  if (e) candidates.push(movable(e, rE === 0 ? 12 : rE))
  if (a) candidates.push(movable(a, rA === 0 ? 12 : rA))
  if (!candidates.length) return null
  candidates.sort((x, y) => (x.barre ?? 0) - (y.barre ?? 0))
  return candidates[0]
}

/** Sammelt alle Akkorde (in Reihenfolge des ersten Auftretens) */
export function uniqueChords(chords: string[]): string[] {
  return [...new Set(chords)]
}

// ---------- Index, Vereinfachen, Kapo ----------

/** Einheitliche Schreibweise ohne Basston: "H7" → "B7", "A#m" → "Bbm", "A/C#" → "A" */
export function canonical(chord: string): string {
  const n = normalize(chord)
  return n ? n.root + n.suffix : chord
}

/** Grundton + Tongeschlecht, z. B. "Am7" → "Am", "Cmaj7" → "C", "E7b9" → "E7" */
export function simplifyChord(chord: string): string {
  const m = chord.match(CHORD_RE)
  if (!m) return chord
  const root = m[1] + m[2]
  const suffix = SUFFIX_ALIAS[m[3]] ?? m[3]
  let simple = ''
  if (/^(m(?!aj)|min|dim|°|ø)/.test(suffix)) simple = 'm'
  else if (/^(7|9|11|13)/.test(suffix)) simple = '7'
  return root + simple
}

/** Gilt ein Griff als "leicht" (offen, ohne Barré)? */
export function isOpenShape(chord: string): boolean {
  const s = shapeFor(chord)
  return !!s && !s.barre && Math.max(...s.frets) <= 3
}

/**
 * Findet den Kapo-Bund (0–7), bei dem die Griffe am leichtesten sind.
 * chords = klingende Akkorde. Ergebnis: Bund + Anteil offener Griffe.
 */
export function bestCapo(chords: string[]): { capo: number; easy: number } {
  const unique = [...new Set(chords.map(canonical))]
  let best = { capo: 0, easy: -1 }
  for (let capo = 0; capo <= 7; capo++) {
    const easy = unique.filter((c) => isOpenShape(transposeChord(c, -capo))).length / Math.max(1, unique.length)
    // kleiner Malus pro Bund, damit ohne Kapo bei Gleichstand gewinnt
    if (easy - capo * 0.01 > best.easy - best.capo * 0.01) best = { capo, easy }
  }
  return best
}

/** Gängige Griffe für Auswahl-Listen (Profil, Lexikon) */
export const COMMON_CHORDS = [
  'C', 'D', 'E', 'G', 'A', 'Am', 'Em', 'Dm',
  'E7', 'A7', 'D7', 'G7', 'B7', 'C7',
  'F', 'Bm', 'Fmaj7', 'Cmaj7', 'Am7', 'Em7', 'Dm7',
  'Asus2', 'Asus4', 'Dsus2', 'Dsus4', 'Esus4',
  'F#m', 'Bb', 'Cm', 'Gm', 'Fm', 'B', 'F#', 'C#m', 'Eb', 'Ab',
]

export const STARTER_CHORDS: Record<string, string[]> = {
  beginner: ['C', 'D', 'E', 'G', 'A', 'Am', 'Em', 'Dm', 'E7', 'A7', 'D7', 'G7'],
  intermediate: ['C', 'D', 'E', 'G', 'A', 'Am', 'Em', 'Dm', 'E7', 'A7', 'D7', 'G7', 'B7', 'C7', 'F', 'Bm', 'Fmaj7', 'Am7', 'Em7', 'Dm7', 'Cmaj7', 'Dsus4', 'Asus2'],
  advanced: COMMON_CHORDS,
}
