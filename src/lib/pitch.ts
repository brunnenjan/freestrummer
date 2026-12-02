/* ---------- Tonhöhenerkennung (YIN) & Stimmungen ---------- */

export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const

export interface PitchResult {
  /** Grundfrequenz in Hz */
  freq: number
  /** 0…1, wie periodisch das Signal ist (1 = perfekt) */
  clarity: number
  /** Effektivwert des Signals */
  rms: number
}

export interface DetectOptions {
  minFreq?: number
  maxFreq?: number
  /** Unterhalb dieses Effektivwerts gilt das Signal als Stille */
  rmsThreshold?: number
  /** YIN-Schwelle für das normierte Differenzmaß (kleiner = strenger) */
  threshold?: number
  /** Ergebnisse mit geringerer Klarheit werden verworfen */
  minClarity?: number
}

export function rms(buf: Float32Array): number {
  let sum = 0
  for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i]
  return Math.sqrt(sum / buf.length)
}

let scratch = new Float32Array(0)

/**
 * Grundfrequenz per YIN-Algorithmus (de Cheveigné & Kawahara 2002).
 * Robust für Gitarre (ca. 70–1000 Hz). Gibt null bei Stille oder unklarem Signal zurück.
 */
export function detectPitch(buf: Float32Array, sampleRate: number, opts: DetectOptions = {}): PitchResult | null {
  const { minFreq = 60, maxFreq = 1200, rmsThreshold = 0.01, threshold = 0.15, minClarity = 0.8 } = opts
  const level = rms(buf)
  if (level < rmsThreshold) return null

  const tauMin = Math.max(2, Math.floor(sampleRate / maxFreq))
  const tauMax = Math.min(Math.floor(sampleRate / minFreq), Math.floor(buf.length / 2))
  const win = Math.min(buf.length - tauMax, 2048)
  if (win <= 0 || tauMax <= tauMin) return null

  if (scratch.length < tauMax + 1) scratch = new Float32Array(tauMax + 1)
  const d = scratch

  // Differenzfunktion
  d[0] = 0
  for (let tau = 1; tau <= tauMax; tau++) {
    let sum = 0
    for (let j = 0; j < win; j++) {
      const diff = buf[j] - buf[j + tau]
      sum += diff * diff
    }
    d[tau] = sum
  }

  // Kumulativ-mittelwertnormierte Differenz
  d[0] = 1
  let running = 0
  for (let tau = 1; tau <= tauMax; tau++) {
    running += d[tau]
    d[tau] = running > 0 ? (d[tau] * tau) / running : 1
  }

  // Erstes Minimum unter der Schwelle suchen
  let best = -1
  for (let tau = tauMin; tau <= tauMax; tau++) {
    if (d[tau] < threshold) {
      while (tau + 1 <= tauMax && d[tau + 1] < d[tau]) tau++
      best = tau
      break
    }
  }
  // Fallback: globales Minimum
  if (best < 0) {
    let min = Infinity
    for (let tau = tauMin; tau <= tauMax; tau++) {
      if (d[tau] < min) {
        min = d[tau]
        best = tau
      }
    }
  }
  if (best < 0) return null

  const clarity = Math.max(0, 1 - d[best])
  if (clarity < minClarity) return null

  // Parabolische Interpolation für Sub-Sample-Genauigkeit
  let tauExact = best
  if (best > tauMin && best < tauMax) {
    const a = d[best - 1]
    const b = d[best]
    const c = d[best + 1]
    const denom = a + c - 2 * b
    if (denom !== 0) tauExact = best + (a - c) / (2 * denom)
  }

  const freq = sampleRate / tauExact
  if (!isFinite(freq) || freq < minFreq || freq > maxFreq) return null
  return { freq, clarity, rms: level }
}

/* ---------- Noten & Cent ---------- */

export function freqToMidi(freq: number, a4 = 440): number {
  return 69 + 12 * Math.log2(freq / a4)
}

export function midiToFreq(midi: number, a4 = 440): number {
  return a4 * Math.pow(2, (midi - 69) / 12)
}

/** Abweichung von f gegenüber ref in Cent */
export function centsBetween(freq: number, ref: number): number {
  return 1200 * Math.log2(freq / ref)
}

export function noteName(midi: number): { name: string; octave: number } {
  const m = Math.round(midi)
  return { name: NOTE_NAMES[((m % 12) + 12) % 12], octave: Math.floor(m / 12) - 1 }
}

export function median(values: number[]): number {
  const s = [...values].sort((a, b) => a - b)
  const mid = s.length >> 1
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2
}

/* ---------- Stimmungen ---------- */

export interface TuningString {
  midi: number
  /** Anzeigename, z. B. „H (B)“ */
  label: string
}

export interface Tuning {
  id: string
  name: string
  /** Tiefste Saite zuerst */
  strings: TuningString[]
}

const s = (midi: number, label?: string): TuningString => {
  const n = noteName(midi)
  return { midi, label: label ?? (n.name === 'B' ? 'H (B)' : n.name) }
}

export const TUNINGS: Tuning[] = [
  { id: 'standard', name: 'Standard (E A D G H E)', strings: [s(40), s(45), s(50), s(55), s(59), s(64)] },
  { id: 'dropd', name: 'Drop D (D A D G H E)', strings: [s(38), s(45), s(50), s(55), s(59), s(64)] },
  { id: 'dadgad', name: 'DADGAD', strings: [s(38), s(45), s(50), s(55), s(57), s(62)] },
  { id: 'openg', name: 'Open G (D G D G H D)', strings: [s(38), s(43), s(50), s(55), s(59), s(62)] },
  {
    id: 'halfdown',
    name: 'Halbton tiefer (Eb Ab Db Gb Bb Eb)',
    strings: [s(39, 'Eb'), s(44, 'Ab'), s(49, 'Db'), s(54, 'Gb'), s(58, 'Bb'), s(63, 'Eb')],
  },
]

/** Index der Saite, deren Zielton der Frequenz am nächsten liegt */
export function nearestString(freq: number, strings: TuningString[], a4 = 440): number {
  let best = 0
  let bestDist = Infinity
  strings.forEach((st, i) => {
    const dist = Math.abs(centsBetween(freq, midiToFreq(st.midi, a4)))
    if (dist < bestDist) {
      bestDist = dist
      best = i
    }
  })
  return best
}
