// Schnell-Import: eingefügte Akkordblätter (z. B. von Tab-Seiten) und ChordPro-Dateien verstehen.
// Alles, was hier importiert wird, bleibt lokal im Browser der Nutzer:innen.
import type { Song, SongType } from '../types'
import { isChord } from './chords'
import { chordsInSheet, isChordLine, isTabLine } from './parse'
import { midiToNote, noteToMidi } from './voice'
import { groupOf, norm } from './songs'

export interface ParsedSheet {
  title?: string
  artist?: string
  key?: string
  capo?: number
  tuning?: string
  timeSignature?: string
  tempo?: number
  type: SongType
  source: string
  /** Kurze Zusammenfassung dessen, was erkannt wurde */
  found: string[]
  chordLines: number
}

const SECTION_DE: [RegExp, string][] = [
  [/^pre[- ]?chorus/i, 'Pre-Chorus'],
  [/^post[- ]?chorus/i, 'Post-Chorus'],
  [/^chorus|^refrain/i, 'Refrain'],
  [/^verse|^strophe/i, 'Strophe'],
  [/^bridge/i, 'Bridge'],
  [/^intro/i, 'Intro'],
  [/^outro|^ending/i, 'Outro'],
  [/^interlude|^instrumental/i, 'Zwischenspiel'],
  [/^solo/i, 'Solo'],
  [/^riff/i, 'Riff'],
  [/^hook/i, 'Hook'],
]

/** "[Verse 2]" → "Strophe 2", unbekannte Namen bleiben */
function sectionName(raw: string): string {
  const t = raw.trim().replace(/:$/, '')
  for (const [re, de] of SECTION_DE) {
    if (re.test(t)) return t.replace(/^[a-z-]+(\s*[- ]?chorus)?/i, de).replace(/\s+/g, ' ').trim()
  }
  return t
}

const SECTION_WORD = /^(pre[- ]?chorus|post[- ]?chorus|chorus|refrain|verse|strophe|bridge|intro|outro|ending|interlude|instrumental|solo|riff|hook)\b/i
const JUNK = [
  /ultimate-?guitar/i,
  /^\s*(page|seite)\s*\d+\s*\/\s*\d+\s*$/i,
  /^\s*(difficulty|schwierigkeit|author|tabbed by|transcribed by|rating|views|last update|created)\b.*$/i,
  /^\s*x\s*$/i,
  /^\s*\*{3,}\s*$/,
]

const PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11, H: 11 }
export function keyPc(key: string | undefined): number | null {
  const m = key?.trim().match(/^([A-H])([#b]?)/)
  if (!m) return null
  return (PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12
}

function parseCapo(v: string): number | undefined {
  if (/no capo|kein|ohne|none/i.test(v)) return 0
  const n = v.match(/\d+/)
  return n ? Math.min(12, Number(n[0])) : undefined
}

export function parsePastedSheet(text: string): ParsedSheet {
  const out: ParsedSheet = { type: 'chords', source: '', found: [], chordLines: 0 }
  let lines = text
    .replace(/\r\n?/g, '\n')
    .replace(/\t/g, '    ')
    .replace(/ /g, ' ')
    // Markup aus kopierten Rohdaten mancher Tab-Seiten
    .replace(/\[\/?(ch|tab)\]/gi, '')
    .split('\n')
    .map((l) => l.replace(/\s+$/, ''))

  // --- ChordPro-Direktiven ---
  const body: string[] = []
  for (const line of lines) {
    const d = line.trim().match(/^\{\s*([a-z_]+)\s*:\s*(.*?)\s*\}$/i)
    if (d) {
      const [, name, value] = d
      const n = name.toLowerCase()
      if (n === 'title' || n === 't') out.title = value
      else if (n === 'artist' || n === 'subtitle' || n === 'st' || n === 'composer') out.artist ??= value
      else if (n === 'key') out.key = value
      else if (n === 'capo') out.capo = parseCapo(value)
      else if (n === 'time') out.timeSignature = value
      else if (n === 'tempo') out.tempo = Number(value) || undefined
      else body.push(line)
      continue
    }
    body.push(line)
  }
  lines = body

  // --- Kopfzeilen (vor dem ersten Akkord/Abschnitt) ---
  const firstMusic = lines.findIndex((l) => isChordLine(l) || isTabLine(l) || /\[[A-H][^\]]*\]/.test(l) || /^\s*\[[^\]]+\]\s*$/.test(l))
  const headEnd = firstMusic < 0 ? Math.min(lines.length, 6) : firstMusic
  const keep: string[] = []
  lines.forEach((line, i) => {
    const t = line.trim()
    if (JUNK.some((re) => re.test(t))) return
    let m: RegExpMatchArray | null
    if ((m = t.match(/^(capo|kapo|kapodaster)\s*[:\-]?\s*(.*)$/i))) {
      const c = parseCapo(m[2])
      if (c !== undefined) {
        out.capo = c
        return
      }
    }
    // „Title: …“ / „Artist: …“ (OnSong, OpenSong, viele Text-Exporte)
    if ((m = t.match(/^(title|titel)\s*:\s*(.+)$/i))) {
      out.title = m[2].trim()
      return
    }
    if ((m = t.match(/^(artist|interpret|author|autor|by)\s*:\s*(.+)$/i))) {
      out.artist = m[2].trim()
      return
    }
    if ((m = t.match(/^(key|tonart)\s*[:\-]\s*([A-H][#b]?m?)\b/i))) {
      out.key = m[2]
      return
    }
    if ((m = t.match(/^(tuning|stimmung)\s*[:\-]\s*(.+)$/i))) {
      if (!/standard|e a d g b e|eadgbe/i.test(m[2])) out.tuning = m[2].trim()
      return
    }
    if ((m = t.match(/^(tempo|bpm)\s*[:\-]?\s*(\d{2,3})/i))) {
      out.tempo = Number(m[2])
      return
    }
    if (i < headEnd && t) {
      // "Wonderwall Chords by Oasis" / "Wonderwall Akkorde von Oasis"
      if ((m = t.match(/^(.+?)\s+(?:chords|tabs?|akkorde|ukulele chords|guitar pro)\s+(?:by|von)\s+(.+)$/i))) {
        out.title ??= m[1].trim()
        out.artist ??= m[2].trim()
        return
      }
      // "Oasis – Wonderwall"
      if (!out.title && (m = t.match(/^([^[\]{}]+?)\s+[-–—]\s+([^[\]{}]+)$/)) && !isChordLine(t)) {
        out.artist ??= m[1].trim()
        out.title = m[2].trim()
        return
      }
      // einzelne Kopfzeile ohne Akkorde als Titel
      if (!out.title && i === lines.findIndex((l) => l.trim()) && t.length < 60 && !isChordLine(t) && !/[.!?,]$/.test(t)) {
        out.title = t
        return
      }
    }
    // Abschnitte: "[Verse 1]", "Chorus:", "[Intro]"
    if ((m = t.match(/^\[([^\]]+)\]$/)) && !isChord(m[1].trim())) {
      keep.push(`{c: ${sectionName(m[1])}}`)
      return
    }
    if (SECTION_WORD.test(t) && /^[A-Za-zäöüÄÖÜ\- ]+\s*\d*\s*:?\s*(x\s*\d+)?$/.test(t) && t.length < 30) {
      keep.push(`{c: ${sectionName(t)}}`)
      return
    }
    // "Strumming: D DU UDU" → Hinweiszeile
    if (/^(strumming|anschlag|pattern)\b/i.test(t)) {
      keep.push('# ' + t)
      return
    }
    keep.push(line)
  })

  // Mehrere Leerzeilen zusammenfassen, Ränder trimmen
  const src = keep.join('\n').replace(/\n{3,}/g, '\n\n').replace(/^\n+|\n+$/g, '')
  const all = src.split('\n')
  const tabLines = all.filter(isTabLine).length
  out.chordLines = all.filter((l) => isChordLine(l) || /\[[A-H][^\]]*\]\S/.test(l)).length
  out.type = tabLines >= 6 && tabLines > out.chordLines * 2 ? 'tab' : 'chords'
  out.source = src

  if (!out.key && out.type === 'chords') {
    const first = chordsInSheet(src)[0]
    if (first) out.key = first.match(/^[A-H][#b]?m?(?!aj)/)?.[0]
  }

  if (out.title) out.found.push(`Titel „${out.title}“`)
  if (out.artist) out.found.push(`Interpret ${out.artist}`)
  if (out.key) out.found.push(`Tonart ${out.key}`)
  if (out.capo) out.found.push(`Kapo ${out.capo}`)
  if (out.tuning) out.found.push(`Stimmung ${out.tuning}`)
  if (out.chordLines) out.found.push(`${out.chordLines} Zeilen mit Akkorden`)
  if (out.type === 'tab') out.found.push('Tab erkannt')
  return out
}

/** Passender Song aus der Bibliothek (gleicher Titel, ggf. gleicher Interpret) */
export function findLibraryMatch(all: Song[], title?: string, artist?: string): Song | undefined {
  if (!title) return undefined
  const t = norm(title).replace(/[^a-z0-9]/g, '')
  const candidates = all.filter((s) => !s.custom && norm(s.title).replace(/[^a-z0-9]/g, '') === t)
  if (!candidates.length) return undefined
  const a = artist ? norm(artist) : ''
  return candidates.find((s) => a && norm(s.artist).includes(a)) ?? candidates.find((s) => s.chordsOnly) ?? candidates[0]
}

/** Stimmumfang des Bibliothek-Songs auf Tonart/Kapo der eingefügten Version umrechnen */
function shiftRange(base: Song, key?: string, capo = 0): [string, string] | undefined {
  if (!base.vocalRange) return undefined
  const bp = keyPc(base.key)
  const np = keyPc(key)
  const baseCapo = base.capo ?? 0
  // klingende Tonart vergleichen; gleiche klingende Tonart = nur der Kapo verschiebt die notierten Töne
  let diff = 0
  if (bp != null && np != null) {
    diff = (((np + capo - (bp + baseCapo)) % 12) + 12) % 12
    if (diff > 6) diff -= 12
  }
  const shift = baseCapo - capo + diff
  const lo = noteToMidi(base.vocalRange[0])
  const hi = noteToMidi(base.vocalRange[1])
  return lo == null || hi == null ? undefined : [midiToNote(lo + shift), midiToNote(hi + shift)]
}

/** Aus dem Eingefügten einen eigenen Song bauen – passend zur Bibliothek, wenn möglich */
export function buildImportedSong(p: ParsedSheet, base?: Song, overrides: Partial<Song> = {}): Song {
  const key = overrides.key ?? p.key ?? base?.key
  const capo = overrides.capo ?? p.capo ?? (p.key ? 0 : base?.capo)
  return {
    id: '',
    title: p.title ?? base?.title ?? 'Ohne Titel',
    artist: p.artist ?? base?.artist ?? 'Unbekannt',
    difficulty: base?.difficulty ?? 'intermediate',
    type: p.type,
    key,
    capo: capo || undefined,
    tuning: p.tuning ?? base?.tuning,
    timeSignature: p.timeSignature ?? base?.timeSignature,
    tempo: p.tempo ?? base?.tempo,
    group: base ? groupOf(base) : undefined,
    version: base ? 'Mit Text' : undefined,
    genre: base?.genre,
    album: base?.album,
    year: base?.year,
    vocalRange: base ? shiftRange(base, key, capo ?? 0) : undefined,
    notes: base?.notes,
    source: p.source,
    ...overrides,
  }
}

/** Freie ID für einen eigenen Song */
export function freeId(all: Song[], title: string, slugify: (s: string) => string): string {
  const base = 'eigen-' + (slugify(title) || 'song')
  let id = base
  let n = 2
  while (all.some((s) => s.id === id)) id = `${base}-${n++}`
  return id
}
