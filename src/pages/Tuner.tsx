import '../tuner.css'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  TUNINGS,
  centsBetween,
  detectPitch,
  freqToMidi,
  median,
  midiToFreq,
  nearestString,
  noteName,
} from '../lib/pitch'

const A4_MIN = 432
const A4_MAX = 446
const IN_TUNE = 5
const HISTORY = 5
const HOLD_MS = 700

type Status = 'idle' | 'starting' | 'running'

interface Reading {
  freq: number
  at: number
}

function micErrorMessage(err: unknown): string {
  const name = err instanceof DOMException || err instanceof Error ? err.name : ''
  switch (name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'Der Mikrofonzugriff wurde verweigert. Erlaube ihn in den Browser-Einstellungen (meist über das Schloss-Symbol in der Adressleiste) und versuche es erneut.'
    case 'NotFoundError':
    case 'OverconstrainedError':
      return 'Es wurde kein Mikrofon gefunden. Schließe ein Mikrofon an oder prüfe die Systemeinstellungen.'
    case 'NotReadableError':
    case 'AbortError':
      return 'Das Mikrofon ist gerade nicht verfügbar – vielleicht nutzt es eine andere App. Schließe sie und versuche es erneut.'
    default:
      return 'Das Mikrofon konnte nicht gestartet werden. Bitte lade die Seite neu und versuche es erneut.'
  }
}

/** Gezupfter Referenzton: obertonreiche Wellenform mit Anschlag und Ausklingen */
function playTone(ctx: AudioContext, freq: number, duration = 2) {
  const t = ctx.currentTime + 0.01
  const real = new Float32Array([0, 0, 0, 0, 0, 0, 0, 0])
  const imag = new Float32Array([0, 1, 0.55, 0.3, 0.18, 0.1, 0.05, 0.03])
  const osc = ctx.createOscillator()
  osc.setPeriodicWave(ctx.createPeriodicWave(real, imag))
  osc.frequency.value = freq

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(Math.min(8000, freq * 8), t)
  filter.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 2), t + duration)

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(0.35, t + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.12, t + 0.4)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration)

  osc.connect(filter).connect(gain).connect(ctx.destination)
  osc.start(t)
  osc.stop(t + duration + 0.05)
  return osc
}

function CentsMeter({ cents, active }: { cents: number | null; active: boolean }) {
  const clamped = cents == null ? 0 : Math.max(-50, Math.min(50, cents))
  const angle = (clamped / 50) * 60
  const abs = cents == null ? null : Math.abs(cents)
  const tone = abs == null ? 'idle' : abs <= IN_TUNE ? 'ok' : abs <= 15 ? 'near' : 'off'
  const cx = 100
  const cy = 108
  const r = 86
  const pt = (deg: number, radius: number) => {
    const rad = ((deg - 90) * Math.PI) / 180
    return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)]
  }
  const arc = (from: number, to: number, radius: number) => {
    const [x1, y1] = pt(from, radius)
    const [x2, y2] = pt(to, radius)
    return `M ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2}`
  }
  const ticks = []
  for (let c = -50; c <= 50; c += 10) {
    const deg = (c / 50) * 60
    const major = c % 50 === 0 || c === 0
    const [x1, y1] = pt(deg, r - (major ? 12 : 7))
    const [x2, y2] = pt(deg, r)
    ticks.push(<line key={c} x1={x1} y1={y1} x2={x2} y2={y2} className={'tm-tick' + (major ? ' major' : '')} />)
  }
  const zone = (IN_TUNE / 50) * 60

  return (
    <svg
      className={`tuner-meter ${tone}${active ? '' : ' dim'}`}
      viewBox="0 0 200 124"
      role="meter"
      aria-label="Abweichung in Cent"
      aria-valuemin={-50}
      aria-valuemax={50}
      aria-valuenow={cents == null ? 0 : Math.round(clamped)}
      aria-valuetext={cents == null ? 'Kein Ton' : `${Math.round(cents)} Cent`}
    >
      <path d={arc(-60, 60, r)} className="tm-arc" />
      <path d={arc(-zone, zone, r)} className="tm-zone" />
      {ticks}
      <text x={pt(-60, r + 2)[0] - 4} y={cy + 12} className="tm-label" textAnchor="middle">−50</text>
      <text x={cx} y={cy - r - 6} className="tm-label" textAnchor="middle">0</text>
      <text x={pt(60, r + 2)[0] + 4} y={cy + 12} className="tm-label" textAnchor="middle">+50</text>
      <g className="tm-needle" style={{ transform: `rotate(${angle}deg)`, transformOrigin: `${cx}px ${cy}px` }}>
        <line x1={cx} y1={cy} x2={cx} y2={cy - r + 4} />
      </g>
      <circle cx={cx} cy={cy} r={5} className="tm-hub" />
    </svg>
  )
}

export function Tuner() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)
  const [tuningId, setTuningId] = useState(TUNINGS[0].id)
  const [a4, setA4] = useState(440)
  const [locked, setLocked] = useState<number | null>(null)
  const [reading, setReading] = useState<Reading | null>(null)
  const [playing, setPlaying] = useState<number | null>(null)

  const tuning = TUNINGS.find((t) => t.id === tuningId) ?? TUNINGS[0]

  const micCtx = useRef<AudioContext | null>(null)
  const stream = useRef<MediaStream | null>(null)
  const raf = useRef(0)
  const toneCtx = useRef<AudioContext | null>(null)
  const toneOsc = useRef<OscillatorNode | null>(null)
  const toneTimer = useRef(0)

  const secure = typeof window !== 'undefined' && window.isSecureContext
  const hasMic = typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia

  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current)
    raf.current = 0
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
    void micCtx.current?.close().catch(() => {})
    micCtx.current = null
    setReading(null)
    setStatus('idle')
  }, [])

  const start = useCallback(async () => {
    setError(null)
    if (!hasMic) {
      setError(
        secure
          ? 'Dein Browser unterstützt keinen Mikrofonzugriff.'
          : 'Mikrofonzugriff ist nur über https:// oder localhost möglich. Öffne die Seite über eine sichere Adresse.',
      )
      return
    }
    setStatus('starting')
    // AudioContext sofort im Klick anlegen (Autoplay-Regeln)
    const ctx = new AudioContext()
    micCtx.current = ctx
    try {
      const media = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      })
      if (micCtx.current !== ctx) {
        // Inzwischen gestoppt oder Seite verlassen
        media.getTracks().forEach((t) => t.stop())
        return
      }
      stream.current = media
      await ctx.resume()
      const source = ctx.createMediaStreamSource(media)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 4096
      source.connect(analyser)
      const buf = new Float32Array(analyser.fftSize)
      let history: number[] = []
      let lastShown = 0

      const loop = () => {
        analyser.getFloatTimeDomainData(buf)
        const res = detectPitch(buf, ctx.sampleRate, { minFreq: 65, maxFreq: 1100 })
        const now = performance.now()
        if (res) {
          const last = history[history.length - 1]
          if (last != null && Math.abs(centsBetween(res.freq, last)) > 80) history = []
          history.push(res.freq)
          if (history.length > HISTORY) history.shift()
          if (history.length >= 2) {
            setReading({ freq: median(history), at: now })
            lastShown = now
          }
        } else if (lastShown && now - lastShown > HOLD_MS) {
          history = []
          lastShown = 0
          setReading(null)
        }
        raf.current = requestAnimationFrame(loop)
      }
      raf.current = requestAnimationFrame(loop)
      setStatus('running')
    } catch (err) {
      if (micCtx.current === ctx) {
        void ctx.close().catch(() => {})
        micCtx.current = null
      }
      setError(micErrorMessage(err))
      setStatus('idle')
    }
  }, [hasMic, secure])

  const playRef = useCallback(
    (index: number) => {
      const ctx = (toneCtx.current ??= new AudioContext())
      void ctx.resume()
      try {
        toneOsc.current?.stop()
      } catch {
        /* schon gestoppt */
      }
      toneOsc.current = playTone(ctx, midiToFreq(tuning.strings[index].midi, a4))
      setPlaying(index)
      window.clearTimeout(toneTimer.current)
      toneTimer.current = window.setTimeout(() => setPlaying(null), 2000)
    },
    [tuning, a4],
  )

  // Aufräumen beim Verlassen der Seite
  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current)
      stream.current?.getTracks().forEach((t) => t.stop())
      void micCtx.current?.close().catch(() => {})
      micCtx.current = null
      window.clearTimeout(toneTimer.current)
      void toneCtx.current?.close().catch(() => {})
      toneCtx.current = null
    },
    [],
  )

  useEffect(() => setLocked(null), [tuningId])

  // Anzeige berechnen
  const freq = reading?.freq ?? null
  const auto = freq != null ? nearestString(freq, tuning.strings, a4) : null
  const target = locked ?? null
  let cents: number | null = null
  let note: { name: string; octave: number } | null = null
  let targetFreq: number | null = null
  if (freq != null) {
    const midi = freqToMidi(freq, a4)
    note = noteName(midi)
    if (target != null) {
      targetFreq = midiToFreq(tuning.strings[target].midi, a4)
      cents = centsBetween(freq, targetFreq)
    } else {
      targetFreq = midiToFreq(Math.round(midi), a4)
      cents = centsBetween(freq, targetFreq)
    }
  }
  const highlighted = locked ?? auto
  const verdict =
    cents == null ? null : Math.abs(cents) <= IN_TUNE ? 'gestimmt' : cents < 0 ? 'zu tief' : 'zu hoch'
  const verdictClass = cents == null ? '' : Math.abs(cents) <= IN_TUNE ? 'ok' : Math.abs(cents) <= 15 ? 'near' : 'off'
  const running = status === 'running'

  return (
    <main className="page tuner-page">
      <h1>Stimmgerät</h1>
      <p className="muted">
        Zupfe eine Saite – das Stimmgerät erkennt den Ton über das Mikrofon. Tippe auf eine Saite, um sie festzulegen,
        oder auf ▶, um den Referenzton zu hören.
      </p>

      <section className="tuner-card" aria-label="Stimmanzeige">
        <div className="tuner-controls">
          {running || status === 'starting' ? (
            <button className="btn" onClick={stop}>■ Stopp</button>
          ) : (
            <button className="btn primary" onClick={() => void start()}>Stimmgerät starten</button>
          )}
          {status === 'starting' && <span className="muted">Warte auf Mikrofon …</span>}
        </div>

        {error && (
          <p className="tuner-error" role="alert">
            {error}
          </p>
        )}

        <div className={'tuner-display' + (running ? '' : ' idle')}>
          <div className="tuner-note" aria-live="off">
            {note ? (
              <>
                <span className="tn-name">{note.name}</span>
                <span className="tn-oct">{note.octave}</span>
              </>
            ) : (
              <span className="tn-name tn-empty">–</span>
            )}
          </div>
          <CentsMeter cents={cents} active={running && cents != null} />
          <div className="tuner-readout">
            <span className="tr-freq">{freq != null ? `${freq.toFixed(1)} Hz` : '— Hz'}</span>
            <span className={'tr-verdict ' + verdictClass} aria-live="polite">
              {verdict ?? (running ? 'Spiel einen Ton' : 'Bereit')}
            </span>
            <span className="tr-cents">
              {cents != null ? `${cents > 0 ? '+' : cents < 0 ? '−' : '±'}${Math.abs(Math.round(cents))} Cent` : ' '}
            </span>
          </div>
          <p className="tuner-target muted">
            {locked != null
              ? `Ziel: Saite ${6 - locked} · ${tuning.strings[locked].label} (${midiToFreq(tuning.strings[locked].midi, a4).toFixed(2)} Hz) – festgelegt`
              : targetFreq != null
                ? `Automatisch · nächster Ton ${targetFreq.toFixed(2)} Hz`
                : 'Automatische Saitenerkennung'}
          </p>
        </div>

        <div className="tuner-strings" role="group" aria-label="Saiten">
          {tuning.strings.map((st, i) => {
            const n = noteName(st.midi)
            const hz = midiToFreq(st.midi, a4)
            const isLocked = locked === i
            return (
              <div
                key={i}
                className={
                  'tuner-string' + (highlighted === i ? ' hit' : '') + (isLocked ? ' locked' : '') +
                  (highlighted === i && verdictClass === 'ok' ? ' ok' : '')
                }
              >
                <button
                  className="ts-main"
                  aria-pressed={isLocked}
                  onClick={() => setLocked(isLocked ? null : i)}
                  title={isLocked ? 'Festlegung aufheben' : 'Diese Saite festlegen'}
                  aria-label={`Saite ${6 - i}: ${st.label}${n.octave}, ${hz.toFixed(1)} Hertz${isLocked ? ', festgelegt' : ''}`}
                >
                  <span className="ts-num">{6 - i}</span>
                  <span className="ts-label">
                    {st.label}
                    <sub>{n.octave}</sub>
                  </span>
                  <span className="ts-hz">{hz.toFixed(1)}</span>
                </button>
                <button
                  className={'ts-play' + (playing === i ? ' on' : '')}
                  onClick={() => playRef(i)}
                  aria-label={`Referenzton ${st.label}${n.octave} abspielen`}
                  title="Referenzton abspielen"
                >
                  ▶
                </button>
              </div>
            )
          })}
        </div>
        {locked != null && (
          <button className="link" onClick={() => setLocked(null)}>
            Zur automatischen Erkennung zurück
          </button>
        )}
      </section>

      <section className="tuner-settings" aria-label="Einstellungen">
        <label className="tuner-field">
          <span>Stimmung</span>
          <select value={tuningId} onChange={(e) => setTuningId(e.target.value)}>
            {TUNINGS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </label>
        <div className="tuner-field">
          <span id="a4-label">Kammerton A4</span>
          <div className="tuner-a4">
            <button
              className="btn icon"
              onClick={() => setA4((v) => Math.max(A4_MIN, v - 1))}
              disabled={a4 <= A4_MIN}
              aria-label="Kammerton tiefer"
            >
              −
            </button>
            <input
              type="range"
              min={A4_MIN}
              max={A4_MAX}
              step={1}
              value={a4}
              onChange={(e) => setA4(Number(e.target.value))}
              aria-labelledby="a4-label"
              aria-valuetext={`${a4} Hertz`}
            />
            <button
              className="btn icon"
              onClick={() => setA4((v) => Math.min(A4_MAX, v + 1))}
              disabled={a4 >= A4_MAX}
              aria-label="Kammerton höher"
            >
              +
            </button>
            <output className="tuner-a4-val" aria-live="polite">{a4} Hz</output>
            {a4 !== 440 && (
              <button className="link" onClick={() => setA4(440)}>
                440 Hz
              </button>
            )}
          </div>
        </div>
      </section>

      <p className="tuner-hint muted">
        Hinweis: Browser erlauben den Mikrofonzugriff nur auf sicheren Seiten (https:// oder localhost).
        {!secure && ' Diese Seite ist gerade nicht sicher geladen – das Mikrofon funktioniert hier daher nicht.'} Für
        beste Ergebnisse Saite einzeln anschlagen und Umgebungsgeräusche gering halten.
      </p>
    </main>
  )
}
