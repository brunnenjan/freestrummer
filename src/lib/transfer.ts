// Sichern, Übertragen und Importieren: alles in einer Datei, plus ChordPro für andere Apps
import type { Song } from '../types'
import type { SongList } from './lists'
import { parseChordSheet } from './parse'
import { buildImportedSong, findLibraryMatch, freeId } from './importSheet'
import { slugify } from './storage'
import { markBackup } from './keep'
import { FORMAT_LABEL, type Backup, type Detected } from './formats'
import { norm } from './songs'
import { zip } from './zip'

const PREFIX = 'saitenblatt.'
// Diese Schlüssel stecken schon als songs/lists in der Sicherung oder sind nur für diese Sitzung
const SKIP = new Set(['saitenblatt.customSongs.v1', 'saitenblatt.lists.v1', 'saitenblatt.lastBackup', 'saitenblatt.shared'])

/** Profil, Stimmlage, „Übe ich“, Einstellungen: alles außer Songs und Listen */
export function collectSettings(): Record<string, string> {
  const out: Record<string, string> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)!
    if (k.startsWith(PREFIX) && !SKIP.has(k)) out[k] = localStorage.getItem(k) ?? ''
  }
  return out
}

export function restoreSettings(settings: Record<string, string>) {
  for (const [k, v] of Object.entries(settings)) {
    if (k.startsWith(PREFIX) && !SKIP.has(k) && typeof v === 'string') {
      try {
        localStorage.setItem(k, v)
      } catch {
        /* ignorieren */
      }
    }
  }
  for (const e of ['profile', 'stats', 'songs', 'lists']) window.dispatchEvent(new Event('saitenblatt:' + e))
}

export function backupJson(songs: Song[], lists: SongList[], settings: Record<string, string>): string {
  return JSON.stringify({ app: 'freestrummer', version: 3, createdAt: new Date().toISOString(), songs, lists, settings }, null, 2)
}

/** Ein Song als ChordPro-Text (offenes Format, das viele Song-Apps lesen) */
export function toChordPro(song: Song): string {
  const head = [`{title: ${song.title}}`, `{artist: ${song.artist}}`]
  if (song.key) head.push(`{key: ${song.key}}`)
  if (song.capo) head.push(`{capo: ${song.capo}}`)
  if (song.tempo) head.push(`{tempo: ${song.tempo}}`)
  if (song.timeSignature) head.push(`{time: ${song.timeSignature}}`)
  if (song.type === 'tab') return [...head, '', '{start_of_tab}', song.source, '{end_of_tab}', ''].join('\n')

  const body: string[] = []
  let inChorus = false
  for (const l of parseChordSheet(song.source)) {
    const chorus = (l.kind === 'lyrics' || l.kind === 'comment') && l.chorus
    if (chorus !== inChorus && l.kind !== 'empty') {
      body.push(chorus ? '{start_of_chorus}' : '{end_of_chorus}')
      inChorus = chorus
    }
    if (l.kind === 'section') body.push(`{comment: ${l.label}}`)
    else if (l.kind === 'empty') body.push('')
    else if (l.kind === 'comment') body.push(`{comment: ${l.text}}`)
    else body.push(l.segments.map((s) => (s.chord ? `[${s.chord}]` : '') + s.text).join(''))
  }
  if (inChorus) body.push('{end_of_chorus}')
  return [...head, '', ...body].join('\n').replace(/\n{3,}/g, '\n\n') + '\n'
}

export function chordProZip(songs: Song[]): Uint8Array {
  const used = new Set<string>()
  return zip(
    songs.map((s) => {
      let name = `${slugify(s.artist)}-${slugify(s.title)}`
      for (let n = 2; used.has(name); n++) name = `${slugify(s.artist)}-${slugify(s.title)}-${n}`
      used.add(name)
      return { name: name + '.cho', text: toChordPro(s) }
    }),
  )
}

/** Datei speichern: am Handy über „Teilen“ (Dateien, iCloud, AirDrop), sonst als Download */
export async function saveFile(name: string, data: BlobPart, type: string): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const file = new File([data], name, { type })
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean }
  const touch = matchMedia('(pointer: coarse)').matches
  if (touch && nav.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: name })
      return 'shared'
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'cancelled'
    }
  }
  const url = URL.createObjectURL(file)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return 'downloaded'
}

const today = () => new Date().toISOString().slice(0, 10)

export async function exportEverything(songs: Song[], lists: SongList[]) {
  const r = await saveFile(`freestrummer-sicherung-${today()}.json`, backupJson(songs, lists, collectSettings()), 'application/json')
  if (r !== 'cancelled') markBackup()
  return r
}

export function exportChordPro(songs: Song[]) {
  return saveFile(`freestrummer-chordpro-${today()}.zip`, chordProZip(songs) as BlobPart, 'application/zip')
}

// ---------- Import anwenden ----------

export interface ImportLine {
  name: string
  format: string
  ok: boolean
  text: string
  songId?: string
}

export interface ImportPlan {
  songs: Song[]
  lists: SongList[]
  settings: Record<string, string>
  lines: ImportLine[]
}

const sameSong = (a: Song, b: Song) =>
  norm(a.title) === norm(b.title) && norm(a.artist) === norm(b.artist) && a.source.trim() === b.source.trim()

/**
 * Aus erkannten Dateien einen Import-Plan machen:
 * Sicherungen werden 1:1 übernommen, Akkordblätter werden eigene Songs (mit der Bibliothek verbunden, wenn es den Song gibt).
 * Doppelte (gleicher Titel, Interpret und Inhalt) werden übersprungen.
 */
export function planImport(detected: Detected[], all: Song[]): ImportPlan {
  const plan: ImportPlan = { songs: [], lists: [], settings: {}, lines: [] }
  const taken = [...all]
  for (const d of detected) {
    const label = FORMAT_LABEL[d.format]
    if (d.format === 'unsupported') {
      plan.lines.push({ name: d.name, format: label, ok: false, text: d.reason })
      continue
    }
    if (d.format === 'freestrummer') {
      const b: Backup = d.backup
      plan.songs.push(...b.songs)
      plan.lists.push(...b.lists)
      Object.assign(plan.settings, b.settings)
      const extra = Object.keys(b.settings).length ? ', Einstellungen und Fortschritt' : ''
      plan.lines.push({
        name: d.name,
        format: label,
        ok: true,
        text: `${b.songs.length} ${b.songs.length === 1 ? 'Song' : 'Songs'}, ${b.lists.length} ${b.lists.length === 1 ? 'Liste' : 'Listen'}${extra}`,
      })
      continue
    }
    const base = findLibraryMatch(all, d.sheet.title, d.sheet.artist)
    const song = buildImportedSong(d.sheet, base)
    if (taken.some((s) => s.custom && sameSong(s, song)) || plan.songs.some((s) => sameSong(s, song))) {
      plan.lines.push({ name: d.name, format: label, ok: false, text: `„${song.title}“ ist schon da` })
      continue
    }
    const id = freeId(taken, song.title, slugify)
    const next = { ...song, id, custom: true, updatedAt: Date.now() }
    taken.push(next)
    plan.songs.push(next)
    plan.lines.push({
      name: d.name,
      format: label,
      ok: true,
      text: `„${song.title}“ · ${song.artist}${base ? ' · mit Bibliothek verbunden' : ''}`,
      songId: id,
    })
  }
  return plan
}
