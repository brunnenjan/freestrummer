import { useCallback, useEffect, useRef, useState } from 'react'

const MIN = 30
const MAX = 260

function tempoName(bpm: number) {
  if (bpm < 60) return 'Largo'
  if (bpm < 76) return 'Adagio'
  if (bpm < 108) return 'Andante'
  if (bpm < 120) return 'Moderato'
  if (bpm < 168) return 'Allegro'
  return 'Presto'
}

/** Metronom mit Web-Audio-Vorausplanung (taktgenau, auch wenn der Tab ruckelt) */
export function useMetronome(bpm: number, beats: number, volume: number) {
  const [running, setRunning] = useState(false)
  const [beat, setBeat] = useState(-1)
  const ctxRef = useRef<AudioContext | null>(null)
  const cfg = useRef({ bpm, beats, volume })
  cfg.current = { bpm, beats, volume }

  useEffect(() => {
    if (!running) return
    const ctx = (ctxRef.current ??= new AudioContext())
    void ctx.resume()
    let next = ctx.currentTime + 0.06
    let n = 0
    const timeouts: number[] = []

    const click = (time: number, accent: boolean) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.frequency.value = accent ? 1600 : 1000
      const v = Math.max(0.0001, cfg.current.volume)
      gain.gain.setValueAtTime(0.0001, time)
      gain.gain.exponentialRampToValueAtTime(v, time + 0.002)
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.06)
      osc.connect(gain).connect(ctx.destination)
      osc.start(time)
      osc.stop(time + 0.07)
    }

    const tick = () => {
      while (next < ctx.currentTime + 0.12) {
        const b = n % Math.max(1, cfg.current.beats)
        click(next, b === 0 && cfg.current.beats > 1)
        const delay = Math.max(0, (next - ctx.currentTime) * 1000)
        timeouts.push(window.setTimeout(() => setBeat(b), delay))
        next += 60 / cfg.current.bpm
        n++
      }
    }
    tick()
    const id = window.setInterval(tick, 25)
    return () => {
      window.clearInterval(id)
      timeouts.forEach(clearTimeout)
      setBeat(-1)
    }
  }, [running])

  useEffect(() => () => void ctxRef.current?.close(), [])

  return { running, setRunning, beat }
}

interface Props {
  defaultBpm?: number
  timeSignature?: string
}

export function Metronome({ defaultBpm, timeSignature }: Props) {
  const initialBeats = Number(timeSignature?.split('/')[0]) || 4
  const [open, setOpen] = useState(false)
  const [bpm, setBpm] = useState(defaultBpm ?? 90)
  const [beats, setBeats] = useState(initialBeats)
  const [volume, setVolume] = useState(0.6)
  const taps = useRef<number[]>([])
  const { running, setRunning, beat } = useMetronome(bpm, beats, volume)

  useEffect(() => {
    setBpm(defaultBpm ?? 90)
    setBeats(initialBeats)
    setRunning(false)
  }, [defaultBpm, initialBeats, setRunning])

  const clamp = (v: number) => Math.min(MAX, Math.max(MIN, Math.round(v)))

  const tap = useCallback(() => {
    const now = performance.now()
    const recent = [...taps.current.filter((t) => now - t < 2500), now].slice(-6)
    taps.current = recent
    if (recent.length >= 2) {
      const avg = (recent[recent.length - 1] - recent[0]) / (recent.length - 1)
      setBpm(clamp(60000 / avg))
    }
  }, [])

  // Taste M = Metronom an/aus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('input, textarea, select, [contenteditable="true"]')) return
      if (e.key === 'm' || e.key === 'M') {
        setRunning((r) => !r)
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setRunning])

  return (
    <div className="metro">
      <button
        className={'btn' + (running ? ' active' : '')}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        title="Metronom (Taste M)"
      >
        <span className={'metro-led' + (running && beat >= 0 ? (beat === 0 ? ' accent' : ' on') : '')} key={beat} />
        {bpm} BPM
      </button>
      {open && (
        <div className="metro-panel" role="group" aria-label="Metronom">
          <div className="metro-top">
            <button className={'btn play' + (running ? ' active' : '')} onClick={() => setRunning((r) => !r)}>
              {running ? '■ Stopp' : '▶ Start'}
            </button>
            <div className="metro-bpm">
              <button className="btn icon" onClick={() => setBpm((b) => clamp(b - 1))} aria-label="Langsamer">−</button>
              <input
                type="number"
                min={MIN}
                max={MAX}
                value={bpm}
                onChange={(e) => setBpm(clamp(Number(e.target.value) || MIN))}
                aria-label="Tempo in BPM"
              />
              <button className="btn icon" onClick={() => setBpm((b) => clamp(b + 1))} aria-label="Schneller">+</button>
            </div>
            <button className="btn" onClick={tap} title="Mehrmals im Takt tippen">Tap</button>
          </div>
          <input
            className="metro-slider"
            type="range"
            min={MIN}
            max={MAX}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            aria-label="Tempo"
          />
          <div className="metro-row">
            <span className="muted">{tempoName(bpm)}</span>
            <label>
              Schläge
              <select value={beats} onChange={(e) => setBeats(Number(e.target.value))}>
                {[1, 2, 3, 4, 5, 6, 7, 9, 12].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
            <label>
              Lautst.
              <input type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
            </label>
          </div>
          <div className="metro-dots" aria-hidden>
            {Array.from({ length: beats }, (_, i) => (
              <i key={i} className={(i === beat ? 'on' : '') + (i === 0 ? ' first' : '')} />
            ))}
          </div>
          {defaultBpm && bpm !== defaultBpm && (
            <button className="link" onClick={() => setBpm(defaultBpm)}>Song-Tempo ({defaultBpm}) wiederherstellen</button>
          )}
        </div>
      )}
    </div>
  )
}
