// Liest ASCII-Tabs als zeitliche Abfolge von Noten (für den Tab-Player).
import { isTabLine } from './parse'

export interface TabNote {
  string: number // 0 = hohe e-Saite … 5 = tiefe E-Saite
  fret: number
}

export interface TabEvent {
  t: number // Startzeit in Schlägen
  notes: TabNote[]
  system: number
  col: number // Zeichen-Spalte innerhalb des Systems
}

export interface TabSystem {
  index: number
  startLine: number // Zeilennummer im Quelltext
  lines: string[]
  t0: number
  t1: number
  bars: { start: number; end: number; t0: number; t1: number }[]
}

export interface ParsedTab {
  systems: TabSystem[]
  events: TabEvent[]
  totalBeats: number
  beatsPerBar: number
}

/** Teilt den Quelltext in Tab-Systeme (aufeinanderfolgende Tab-Zeilen) */
export function findSystems(lines: string[]): { startLine: number; lines: string[] }[] {
  const out: { startLine: number; lines: string[] }[] = []
  let cur: { startLine: number; lines: string[] } | null = null
  lines.forEach((line, i) => {
    if (isTabLine(line)) {
      if (!cur) cur = { startLine: i, lines: [] }
      cur.lines.push(line)
    } else if (cur) {
      out.push(cur)
      cur = null
    }
  })
  if (cur) out.push(cur)
  return out
}

function barPositions(line: string): number[] {
  const pos: number[] = []
  for (let i = 0; i < line.length; i++) if (line[i] === '|') pos.push(i)
  return pos
}

export function parseTab(source: string, timeSignature = '4/4'): ParsedTab {
  const beatsPerBar = Number(timeSignature.split('/')[0]) || 4
  const lines = source.replace(/\r\n?/g, '\n').split('\n')
  const raw = findSystems(lines)

  // Referenzbreite eines Takts = häufigste innere Taktbreite (Auftakte sind kürzer)
  const widths: number[] = []
  for (const s of raw) {
    const p = barPositions(s.lines[0])
    for (let i = 0; i + 1 < p.length; i++) widths.push(p[i + 1] - p[i] - 1)
  }
  const freq = new Map<number, number>()
  widths.forEach((w) => freq.set(w, (freq.get(w) ?? 0) + 1))
  const ref = [...freq.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0])[0]?.[0] ?? 16
  const beatsPerChar = beatsPerBar / Math.max(1, ref)

  const systems: TabSystem[] = []
  const events: TabEvent[] = []
  let t = 0
  raw.forEach((s, si) => {
    const n = s.lines.length
    const p = barPositions(s.lines[0])
    if (p.length < 2) p.splice(0, p.length, s.lines[0].indexOf('|'), Math.max(...s.lines.map((l) => l.length)))
    const sys: TabSystem = { index: si, startLine: s.startLine, lines: s.lines, t0: t, t1: t, bars: [] }
    const byCol = new Map<number, TabNote[]>()
    for (let b = 0; b + 1 < p.length; b++) {
      const start = p[b] + 1
      const end = p[b + 1]
      const bt0 = t
      for (let li = 0; li < n; li++) {
        // Saitenzuordnung: bei 6 Zeilen von oben e B G D A E, sonst von unten gezählt
        const string = n === 6 ? li : Math.min(5, 6 - n + li)
        const line = s.lines[li]
        let c = start
        while (c < end) {
          if (/\d/.test(line[c] ?? '')) {
            let d = line[c]
            if (/\d/.test(line[c + 1] ?? '') && c + 1 < end) d += line[c + 1]
            const fret = Number(d)
            if (fret <= 24) {
              const list = byCol.get(c) ?? []
              list.push({ string, fret })
              byCol.set(c, list)
            }
            c += d.length
          } else c++
        }
      }
      for (const [col, notes] of [...byCol.entries()].filter(([col]) => col >= start && col < end).sort((a, b) => a[0] - b[0])) {
        events.push({ t: bt0 + (col - start) * beatsPerChar, notes, system: si, col })
      }
      t += (end - start) * beatsPerChar
      sys.bars.push({ start, end, t0: bt0, t1: t })
    }
    sys.t1 = t
    systems.push(sys)
  })
  return { systems, events, totalBeats: t, beatsPerBar }
}

/** Spalte (Zeichenposition) eines Systems zum Zeitpunkt t */
export function colAt(sys: TabSystem, t: number): number {
  const bar = sys.bars.find((b) => t >= b.t0 && t < b.t1) ?? sys.bars[sys.bars.length - 1]
  if (!bar) return 0
  const f = (t - bar.t0) / Math.max(1e-9, bar.t1 - bar.t0)
  return bar.start + f * (bar.end - bar.start)
}
