// Gitarrenklang per Karplus-Strong-Synthese (gezupfte Saite), ohne Samples.

let ctx: AudioContext | null = null
let master: GainNode | null = null
const cache = new Map<number, AudioBuffer>()

export function audio(): { ctx: AudioContext; out: GainNode } {
  if (!ctx) {
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = 0.8
    const comp = ctx.createDynamicsCompressor()
    master.connect(comp).connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return { ctx, out: master! }
}

/** Offene Saiten in Standardstimmung als MIDI-Noten, Index 0 = hohe e-Saite */
export const OPEN_MIDI = [64, 59, 55, 50, 45, 40]

const freq = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12)

function pluckBuffer(midi: number): AudioBuffer {
  const hit = cache.get(midi)
  if (hit) return hit
  const { ctx } = audio()
  const sr = ctx.sampleRate
  const len = Math.floor(sr * 2.2)
  const buf = ctx.createBuffer(1, len, sr)
  const data = buf.getChannelData(0)
  const period = sr / freq(midi)
  const n = Math.max(2, Math.round(period))
  // Anregung: gefiltertes Rauschen (weicher Anschlag)
  const ring = new Float32Array(n)
  let prev = 0
  for (let i = 0; i < n; i++) {
    const r = Math.random() * 2 - 1
    prev = prev * 0.5 + r * 0.5
    ring[i] = prev
  }
  // tiefe Saiten klingen länger
  const decay = midi < 50 ? 0.9965 : midi < 60 ? 0.995 : 0.993
  let idx = 0
  for (let i = 0; i < len; i++) {
    const next = (idx + 1) % n
    const v = ring[idx]
    ring[idx] = decay * 0.5 * (v + ring[next])
    data[i] = v
    idx = next
  }
  // sanftes Einblenden gegen Knacken
  for (let i = 0; i < 64 && i < len; i++) data[i] *= i / 64
  cache.set(midi, buf)
  return buf
}

export interface Voice {
  stop: (at: number) => void
}

export function pluck(midi: number, time: number, gain = 0.5, duration = 2): Voice {
  const { ctx, out } = audio()
  const src = ctx.createBufferSource()
  src.buffer = pluckBuffer(midi)
  const g = ctx.createGain()
  const lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 3200
  g.gain.setValueAtTime(gain, time)
  g.gain.setTargetAtTime(0, time + duration, 0.08)
  src.connect(lp).connect(g).connect(out)
  src.start(time)
  src.stop(time + duration + 0.6)
  return {
    stop: (at: number) => {
      try {
        g.gain.cancelScheduledValues(at)
        g.gain.setTargetAtTime(0, at, 0.015)
      } catch {
        /* bereits beendet */
      }
    },
  }
}

/** Akkord anschlagen. frets: tiefe E → hohe e (wie im Griffbild), -1 = stumm */
export function strum(frets: number[], down = true, spread = 0.025) {
  const { ctx } = audio()
  const now = ctx.currentTime + 0.02
  const notes = frets
    .map((f, i) => (f < 0 ? null : OPEN_MIDI[5 - i] + f))
    .filter((m): m is number => m !== null)
  const order = down ? notes : [...notes].reverse()
  order.forEach((m, i) => pluck(m, now + i * spread, 0.32, 2.4))
}

export function click(time: number, accent = false, volume = 0.5) {
  const { ctx, out } = audio()
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.frequency.value = accent ? 1600 : 1050
  g.gain.setValueAtTime(0.0001, time)
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), time + 0.002)
  g.gain.exponentialRampToValueAtTime(0.0001, time + 0.05)
  osc.connect(g).connect(out)
  osc.start(time)
  osc.stop(time + 0.06)
}
