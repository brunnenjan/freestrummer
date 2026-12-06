// Sammelmodus: Texte für viele Songs nacheinander holen – suchen, übernehmen, automatisch speichern, weiter
import type { Song } from '../types'
import { artistName, norm } from './songs'
import { buildImportedSong, findLibraryMatch, type ParsedSheet } from './importSheet'

const ACTIVE_KEY = 'saitenblatt.collect.active'
const ACTIVE_FOR = 3 * 60 * 60 * 1000

/** Merken, dass gerade gesammelt wird: Lesezeichen und Teilen landen dann im Sammelmodus */
export function markCollecting(on = true) {
  try {
    if (on) localStorage.setItem(ACTIVE_KEY, String(Date.now()))
    else localStorage.removeItem(ACTIVE_KEY)
  } catch {
    /* ignorieren */
  }
}

export function isCollecting(now = Date.now()): boolean {
  try {
    return now - (Number(localStorage.getItem(ACTIVE_KEY)) || 0) < ACTIVE_FOR
  } catch {
    return false
  }
}

/** Websuche nach dem Akkordblatt, z. B. „Wonderwall Oasis chords“ */
export function searchUrl(song: Song): string {
  return 'https://www.google.com/search?q=' + encodeURIComponent(`${song.title} ${artistName(song.artist)} chords`)
}

/** Seitentitel aufräumen: „WONDERWALL CHORDS by Oasis @ Ultimate-Guitar.Com“ → „WONDERWALL CHORDS by Oasis“ */
export function cleanPageTitle(title: string): string {
  return title.split(/\s+[@|•]\s+|\s+[-–—]\s+(?=[^-–—]*\b(?:com|de|net|org|tabs?|guitar|chords?|akkorde)\b[^-–—]*$)/i)[0].trim()
}

export interface Assignment {
  /** Bibliothek-Song, zu dem der Text gehört (oder keiner) */
  base?: Song
  /** wie zugeordnet wurde */
  how: 'match' | 'current' | 'none'
}

/**
 * Zu welchem Song gehört das übernommene Blatt?
 * 1. Titel passt zu einem Song in der Warteschlange
 * 2. Titel passt zu irgendeinem Song der Bibliothek
 * 3. kein Titel erkannt (oder er steckt im aktuellen Titel) → der aktuelle Song
 * 4. sonst: eigener Song ohne Verbindung
 */
export function assignSheet(p: ParsedSheet, queue: Song[], library: Song[], current?: Song): Assignment {
  const inQueue = findLibraryMatch(queue, p.title, p.artist)
  if (inQueue) return { base: inQueue, how: 'match' }
  const inLib = findLibraryMatch(library, p.title, p.artist)
  if (inLib) return { base: inLib, how: 'match' }
  if (current) {
    const t = norm(p.title ?? '')
    const c = norm(current.title)
    if (!t || t.includes(c) || c.includes(t)) return { base: current, how: 'current' }
  }
  return { how: 'none' }
}

/** Fertiger Song zum Speichern: mit Bibliothek-Song verbunden, Titel/Interpret in dessen Schreibweise */
export function songFromSheet(p: ParsedSheet, a: Assignment): Song {
  return buildImportedSong(p, a.base, a.base ? { title: a.base.title, artist: a.base.artist } : {})
}
