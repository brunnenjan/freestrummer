// Formaterkennung für den Import: Was ist das für eine Datei, und wie wird ein Akkordblatt daraus?
import type { Song } from '../types'
import { isSong } from './storage'
import { isList, type SongList } from './lists'
import { parsePastedSheet, type ParsedSheet } from './importSheet'
import { isZip, unzip } from './zip'

export type Format =
  | 'freestrummer'
  | 'chordpro'
  | 'onsong'
  | 'opensong'
  | 'openlyrics'
  | 'songbook-json'
  | 'text'
  | 'unsupported'

export const FORMAT_LABEL: Record<Format, string> = {
  freestrummer: 'Freestrummer-Sicherung',
  chordpro: 'ChordPro',
  onsong: 'OnSong',
  opensong: 'OpenSong',
  openlyrics: 'OpenLyrics',
  'songbook-json': 'Songbook-Export',
  text: 'Akkordblatt (Text)',
  unsupported: 'nicht unterstützt',
}

export interface Backup {
  songs: Song[]
  lists: SongList[]
  settings: Record<string, string>
}

/** Ein erkannter Eintrag: entweder eine Sicherung, ein Akkordblatt oder etwas, das nicht geht */
export type Detected =
  | { name: string; format: 'freestrummer'; backup: Backup }
  | { name: string; format: Exclude<Format, 'freestrummer' | 'unsupported'>; sheet: ParsedSheet }
  | { name: string; format: 'unsupported'; reason: string }

const UNSUPPORTED: [RegExp, string][] = [
  [/\.pdf$/i, 'PDF lässt sich nicht auslesen. Öffne es, markiere den Text und füge ihn ein.'],
  [/\.(gp|gp3|gp4|gp5|gpx|ptb)$/i, 'Guitar-Pro-Dateien werden noch nicht unterstützt.'],
  [/\.(mid|midi|mp3|wav|m4a)$/i, 'Audio- und MIDI-Dateien enthalten kein Akkordblatt.'],
  [/\.(jpe?g|png|heic|gif|webp)$/i, 'Bilder (Fotos von Noten) lassen sich nicht auslesen.'],
  [/\.(docx?|pages|odt|rtf)$/i, 'Textdokumente bitte als .txt speichern oder den Text kopieren.'],
]

const fileTitle = (name: string) =>
  name.replace(/^.*\//, '').replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim()

// ---------- Textformate ----------

/** ChordPro erkennt man an {title:…}-Direktiven oder [G]-Akkorden im Text */
const looksChordPro = (t: string) => /^\s*\{\s*(title|t|artist|subtitle|st|soc|start_of_chorus|c|comment)\s*[:}]/im.test(t)

/** OnSong: Titel in Zeile 1, dann „Key:“/„Capo:“-Zeilen, Abschnitte wie „Verse 1:“ */
const looksOnSong = (t: string) =>
  /^\s*(key|capo|tempo|time|artist|author)\s*:\s*\S/im.test(t) && /^\s*(verse|chorus|bridge|intro|pre-?chorus|tag)\s*\d*\s*:\s*$/im.test(t)

function decodeXml(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, '&')
}

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'))
  return m ? decodeXml(m[1]).trim() : ''
}

const OPENSONG_SECTION: Record<string, string> = { V: 'Verse', C: 'Chorus', B: 'Bridge', P: 'Pre-Chorus', T: 'Tag', I: 'Intro', O: 'Outro' }

/** OpenSong-XML: Zeilen mit „.“ sind Akkorde, mit „ “ Text, „[V1]“ Abschnitte */
export function openSongToText(xml: string): string {
  const head = [`Title: ${tag(xml, 'title')}`]
  const author = tag(xml, 'author')
  if (author) head.push(`Artist: ${author}`)
  const key = tag(xml, 'key')
  if (key) head.push(`Key: ${key}`)
  const capo = tag(xml, 'capo')
  if (capo && capo !== '0') head.push(`Capo: ${capo}`)
  const body = tag(xml, 'lyrics')
    .split('\n')
    .map((l) => {
      const s = l.match(/^\[([A-Z])(\d*)\]\s*$/)
      if (s) return `[${OPENSONG_SECTION[s[1]] ?? s[1]}${s[2] ? ' ' + s[2] : ''}]`
      if (l.startsWith('.')) return l.slice(1)
      if (l.startsWith(';')) return ''
      return l.replace(/^ /, '').replace(/\|/g, '')
    })
  return [...head, '', ...body].join('\n')
}

const OPENLYRICS_SECTION: Record<string, string> = { v: 'Verse', c: 'Chorus', b: 'Bridge', p: 'Pre-Chorus', i: 'Intro', e: 'Outro', o: 'Outro' }

/** OpenLyrics-XML: <chord name="G"/> im Text → [G]-Akkorde */
export function openLyricsToText(xml: string): string {
  const head = [`Title: ${tag(xml, 'title')}`]
  const author = tag(xml, 'author')
  if (author) head.push(`Artist: ${author}`)
  const key = xml.match(/<key>([^<]+)<\/key>/i)?.[1]
  if (key) head.push(`Key: ${key}`)
  const out: string[] = [...head, '']
  for (const m of xml.matchAll(/<verse\s+[^>]*name="([a-z]+)(\d*)[a-z]?"[^>]*>([\s\S]*?)<\/verse>/gi)) {
    out.push(`[${OPENLYRICS_SECTION[m[1].toLowerCase()] ?? m[1]}${m[2] ? ' ' + m[2] : ''}]`)
    const lines = m[3]
      .replace(/<chord\s+name="([^"]+)"\s*\/>/gi, '[$1]')
      .replace(/<chord\s+root="([^"]+)"[^>]*\/>/gi, '[$1]')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/?lines[^>]*>/gi, '\n')
      .replace(/<[^>]+>/g, '')
    out.push(...decodeXml(lines).split('\n').map((l) => l.trim()).filter(Boolean), '')
  }
  return out.join('\n')
}

// ---------- JSON ----------

function parseJsonLoose(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    // z. B. SongbookPro: Versionszeile vor dem JSON
    const i = text.search(/[[{]/)
    return i > 0 ? JSON.parse(text.slice(i)) : undefined
  }
}

const pick = (o: Record<string, unknown>, ...keys: string[]) => {
  for (const k of keys) {
    const v = o[k] ?? o[k[0].toUpperCase() + k.slice(1)]
    if (typeof v === 'string' && v.trim()) return v
    if (typeof v === 'number') return String(v)
  }
  return ''
}

/** Fremde Songbook-Exporte: irgendein Array von Objekten mit Titel und Inhalt */
function songbookEntries(data: unknown): { title: string; artist: string; content: string; key: string; capo: string }[] {
  const arr = Array.isArray(data)
    ? data
    : data && typeof data === 'object'
      ? (Object.values(data as object).find((v) => Array.isArray(v) && v.some((x) => x && typeof x === 'object')) as unknown[] | undefined)
      : undefined
  if (!arr) return []
  return arr
    .filter((x): x is Record<string, unknown> => !!x && typeof x === 'object')
    .map((o) => ({
      title: pick(o, 'title', 'name'),
      artist: pick(o, 'artist', 'author', 'subtitle', 'composer'),
      content: pick(o, 'content', 'chordpro', 'lyrics', 'body', 'text', 'source'),
      key: pick(o, 'key'),
      capo: pick(o, 'capo'),
    }))
    .filter((e) => e.title && e.content)
}

function detectJson(name: string, data: unknown): Detected[] {
  const d = data as Record<string, unknown> | unknown[]
  const list = Array.isArray(d) ? d : Array.isArray(d?.songs) ? (d.songs as unknown[]) : []
  const songs = list.filter(isSong)
  const lists = !Array.isArray(d) && Array.isArray(d?.lists) ? (d.lists as unknown[]).filter(isList) : []
  if (songs.length || lists.length) {
    const settings = !Array.isArray(d) && d?.settings && typeof d.settings === 'object' ? (d.settings as Record<string, string>) : {}
    return [{ name, format: 'freestrummer', backup: { songs, lists, settings } }]
  }
  const entries = songbookEntries(data)
  if (!entries.length) return [{ name, format: 'unsupported', reason: 'In dieser JSON-Datei wurden keine Songs gefunden.' }]
  return entries.map((e) => {
    const head = [`Title: ${e.title}`, e.artist && `Artist: ${e.artist}`, e.key && `Key: ${e.key}`, e.capo && e.capo !== '0' && `Capo: ${e.capo}`]
    return { name: `${name} · ${e.title}`, format: 'songbook-json' as const, sheet: parsePastedSheet([...head.filter(Boolean), '', e.content].join('\n')) }
  })
}

// ---------- Erkennung ----------

/** Einen Text erkennen: Sicherung, XML, ChordPro, OnSong oder einfaches Akkordblatt */
export function detectText(name: string, raw: string): Detected[] {
  const text = raw.replace(/^﻿/, '')
  const t = text.trim()
  if (!t) return [{ name, format: 'unsupported', reason: 'Die Datei ist leer.' }]

  if (/^[[{]/.test(t) || /^\d+(\.\d+)*\s*\n\s*[[{]/.test(t)) {
    try {
      const data = parseJsonLoose(t)
      if (data !== undefined) return detectJson(name, data)
    } catch {
      /* doch kein JSON: als Text weiter (ChordPro beginnt auch mit „{“) */
    }
  }

  if (/^<\?xml|^<song[\s>]/i.test(t)) {
    if (/openlyrics/i.test(t)) return [{ name, format: 'openlyrics', sheet: withTitle(parsePastedSheet(openLyricsToText(t)), name) }]
    if (/<lyrics>/i.test(t)) return [{ name, format: 'opensong', sheet: withTitle(parsePastedSheet(openSongToText(t)), name) }]
    return [{ name, format: 'unsupported', reason: 'Unbekanntes XML-Format.' }]
  }

  const format = looksChordPro(t) || /\.(cho|chordpro|chopro|crd|pro)$/i.test(name) ? 'chordpro' : looksOnSong(t) || /\.onsong$/i.test(name) ? 'onsong' : 'text'
  const sheet = withTitle(parsePastedSheet(text), name)
  if (!sheet.chordLines && sheet.type === 'chords') return [{ name, format: 'unsupported', reason: 'Keine Akkorde gefunden.' }]
  return [{ name, format, sheet }]
}

function withTitle(p: ParsedSheet, name: string): ParsedSheet {
  if (!p.title && name) {
    const t = fileTitle(name)
    // „Oasis - Wonderwall.txt“
    const m = t.match(/^(.+?)\s+-\s+(.+)$/)
    if (m) {
      p.artist ??= m[1]
      p.title = m[2]
    } else p.title = t
  }
  return p
}

/** Dateien erkennen, auch ZIP-Archive (z. B. Exporte anderer Apps) */
export async function detectFiles(files: { name: string; bytes: Uint8Array }[], depth = 0): Promise<Detected[]> {
  const out: Detected[] = []
  for (const f of files) {
    const bad = UNSUPPORTED.find(([re]) => re.test(f.name))
    if (bad) {
      out.push({ name: f.name, format: 'unsupported', reason: bad[1] })
      continue
    }
    if (isZip(f.bytes)) {
      if (depth > 1) continue
      try {
        const entries = await unzip(f.bytes)
        out.push(...(await detectFiles(entries.map((e) => ({ name: e.name, bytes: e.data })), depth + 1)))
      } catch {
        out.push({ name: f.name, format: 'unsupported', reason: 'Das ZIP-Archiv ließ sich nicht öffnen.' })
      }
      continue
    }
    if (f.bytes.subarray(0, 4).join() === '37,80,68,70') {
      out.push({ name: f.name, format: 'unsupported', reason: UNSUPPORTED[0][1] })
      continue
    }
    out.push(...detectText(f.name, new TextDecoder().decode(f.bytes)))
  }
  return out
}
