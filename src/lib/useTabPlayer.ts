import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { audio, click, OPEN_MIDI, pluck, type Voice } from './audio'
import { colAt, parseTab, type ParsedTab } from './tabPlayer'

export interface PlayerOptions {
  bpm: number
  speed: number // 0.25 … 1.5
  loop: boolean // aktuelles System wiederholen
  countIn: boolean
  metronome: boolean
}

export function useTabPlayer(source: string | null, timeSignature: string | undefined, opts: PlayerOptions) {
  const parsed: ParsedTab | null = useMemo(
    () => (source ? parseTab(source, timeSignature) : null),
    [source, timeSignature],
  )
  const [playing, setPlaying] = useState(false)
  const [system, setSystem] = useState(-1)
  const [countdown, setCountdown] = useState(0)
  const posRef = useRef(0) // Position in Schlägen
  const cursorRef = useRef<HTMLDivElement | null>(null)
  const optsRef = useRef(opts)
  optsRef.current = opts
  const stopRef = useRef<() => void>(() => {})

  const stop = useCallback((reset = false) => {
    stopRef.current()
    stopRef.current = () => {}
    setPlaying(false)
    setCountdown(0)
    if (reset) {
      posRef.current = 0
      setSystem(-1)
    }
  }, [])

  const start = useCallback(
    (fromBeat?: number) => {
      if (!parsed || !parsed.events.length) return
      stopRef.current()
      const { ctx } = audio()
      const o = optsRef.current
      const spb = 60 / (o.bpm * o.speed)
      const sysAt = (b: number) => parsed.systems.find((s) => b >= s.t0 && b < s.t1) ?? parsed.systems[0]
      let begin = fromBeat ?? posRef.current
      if (begin >= parsed.totalBeats - 0.01) begin = 0
      const loopSys = o.loop ? sysAt(begin) : null
      const rangeStart = loopSys ? loopSys.t0 : 0
      const rangeEnd = loopSys ? loopSys.t1 : parsed.totalBeats
      if (begin < rangeStart || begin >= rangeEnd) begin = rangeStart
      const barStarts = new Set(parsed.systems.flatMap((s) => s.bars.map((b) => Math.round(b.t0 * 1000))))
      const pre = o.countIn ? parsed.beatsPerBar : 0

      let segBeat = begin
      let segTime = ctx.currentTime + 0.12 + pre * spb
      let idx = parsed.events.findIndex((e) => e.t >= begin - 1e-6)
      if (idx < 0) idx = parsed.events.length
      let nextClick = Math.ceil(begin - 1e-6)
      const voices: (Voice | null)[] = [null, null, null, null, null, null]
      const timers: number[] = []

      for (let i = 0; i < pre; i++) {
        const at = segTime - (pre - i) * spb
        click(at, i === 0, 0.5)
        timers.push(window.setTimeout(() => setCountdown(pre - i), Math.max(0, (at - ctx.currentTime) * 1000)))
      }
      timers.push(window.setTimeout(() => setCountdown(0), Math.max(0, (segTime - ctx.currentTime) * 1000)))

      const schedule = () => {
        const horizon = ctx.currentTime + 0.25
        for (;;) {
          const ev = parsed.events[idx]
          if (ev && ev.t < rangeEnd - 1e-6) {
            const at = segTime + (ev.t - segBeat) * spb
            if (at > horizon) break
            for (const n of ev.notes) {
              voices[n.string]?.stop(at)
              voices[n.string] = pluck(OPEN_MIDI[n.string] + n.fret, Math.max(at, ctx.currentTime), 0.42, 2.2)
            }
            idx++
            continue
          }
          // Ende des Bereichs erreicht
          const endAt = segTime + (rangeEnd - segBeat) * spb
          if (endAt > horizon) break
          if (!optsRef.current.loop && !loopSys) return
          segTime = endAt
          segBeat = rangeStart
          idx = parsed.events.findIndex((e) => e.t >= rangeStart - 1e-6)
          nextClick = Math.ceil(rangeStart - 1e-6)
        }
        if (optsRef.current.metronome) {
          for (;;) {
            if (nextClick >= rangeEnd - 1e-6) break
            const at = segTime + (nextClick - segBeat) * spb
            if (at > horizon) break
            if (at >= ctx.currentTime) click(at, barStarts.has(Math.round(nextClick * 1000)), 0.35)
            nextClick++
          }
        }
      }
      schedule()
      const interval = window.setInterval(schedule, 30)

      let raf = 0
      let lastSys = -1
      const frame = () => {
        const beat = segBeat + (ctx.currentTime - segTime) / spb
        if (beat >= 0 && ctx.currentTime >= segTime) {
          if (!loopSys && beat >= parsed.totalBeats + 0.3) {
            posRef.current = 0
            stop()
            return
          }
          const b = Math.min(beat, parsed.totalBeats - 1e-6)
          posRef.current = b
          const s = sysAt(b)
          if (s.index !== lastSys) {
            lastSys = s.index
            setSystem(s.index)
          }
          if (cursorRef.current) cursorRef.current.style.transform = `translateX(${colAt(s, b)}ch)`
        }
        raf = requestAnimationFrame(frame)
      }
      raf = requestAnimationFrame(frame)
      setSystem(sysAt(begin).index)
      setPlaying(true)

      stopRef.current = () => {
        window.clearInterval(interval)
        cancelAnimationFrame(raf)
        timers.forEach(clearTimeout)
        const now = ctx.currentTime
        voices.forEach((v) => v?.stop(now))
      }
    },
    [parsed, stop],
  )

  // Tempo/Schleife ändern während der Wiedergabe → an aktueller Stelle neu starten
  const { bpm, speed, loop, countIn, metronome } = opts
  const playingRef = useRef(playing)
  playingRef.current = playing
  useEffect(() => {
    if (playingRef.current) {
      const o = optsRef.current
      optsRef.current = { ...o, countIn: false }
      start(posRef.current)
      optsRef.current = o
    }
  }, [bpm, speed, loop, metronome, start])
  void countIn

  useEffect(() => () => stopRef.current(), [])
  useEffect(() => stop(true), [source, stop])

  const seek = useCallback(
    (sysIndex: number, col: number) => {
      if (!parsed) return
      const s = parsed.systems[sysIndex]
      if (!s) return
      const bar = s.bars.find((b) => col >= b.start - 1 && col < b.end) ?? s.bars[0]
      const f = Math.min(1, Math.max(0, (col - bar.start) / Math.max(1, bar.end - bar.start)))
      const beat = bar.t0 + f * (bar.t1 - bar.t0)
      posRef.current = beat
      setSystem(sysIndex)
      if (cursorRef.current) cursorRef.current.style.transform = `translateX(${Math.max(bar.start, col)}ch)`
      if (playingRef.current) start(beat)
    },
    [parsed, start],
  )

  return {
    parsed,
    playing,
    system,
    countdown,
    cursorRef,
    play: () => start(),
    pause: () => stop(),
    stop: () => stop(true),
    seek,
  }
}

export type TabPlayer = ReturnType<typeof useTabPlayer>
