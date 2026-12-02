import { useCallback, useEffect, useRef, useState } from 'react'

const atBottom = () =>
  window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

/** Scrollt das Fenster gleichmäßig nach unten; stoppt am Ende. speed: 1–10 */
export function useAutoScroll(speed: number) {
  const [playing, setPlaying] = useState(false)
  const speedRef = useRef(speed)
  speedRef.current = speed

  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    let acc = 0
    const step = (t: number) => {
      const dt = Math.min(0.5, (t - last) / 1000)
      last = t
      acc += (4 + speedRef.current * 7) * dt // ca. 11–74 px/s
      const whole = Math.floor(acc)
      if (whole >= 1) {
        window.scrollBy(0, whole)
        acc -= whole
      }
      if (atBottom()) {
        setPlaying(false)
        return
      }
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const toggle = useCallback(() => {
    setPlaying((p) => {
      if (!p && atBottom()) window.scrollTo({ top: 0 })
      return !p
    })
  }, [])

  return { playing, setPlaying, toggle }
}
