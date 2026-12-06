// Eigene Songs behalten: dauerhafter Speicher, Sicherungs-Erinnerung, geteilte Texte, fehlende Texte
import { useEffect, useState } from 'react'
import type { Song } from '../types'
import type { Stats } from './profile'
import type { SongList } from './lists'
import { groupOf } from './songs'
import { cleanPageTitle, isCollecting } from './collect'

const BACKUP_KEY = 'saitenblatt.lastBackup'
const SHARED_KEY = 'saitenblatt.shared'
export const KEEP_EVENT = 'saitenblatt:keep'

/** Browser bitten, die Daten nicht von selbst aufzuräumen (einmal pro Sitzung reicht) */
let asked = false
export function requestPersist() {
  if (asked) return
  asked = true
  navigator.storage?.persist?.().then(() => window.dispatchEvent(new Event(KEEP_EVENT))).catch(() => {})
}

export function lastBackup(): number {
  return Number(localStorage.getItem(BACKUP_KEY)) || 0
}

export function markBackup() {
  try {
    localStorage.setItem(BACKUP_KEY, String(Date.now()))
  } catch {
    /* ignorieren */
  }
  window.dispatchEvent(new Event(KEEP_EVENT))
}

const DAY = 24 * 60 * 60 * 1000

/** Wie viele eigene Songs sind seit der letzten Sicherung neu oder geändert, und sollte man sichern? */
export function backupStatus(songs: Song[], since = lastBackup(), now = Date.now()) {
  const changed = songs.filter((s) => (s.updatedAt ?? 0) > since).length
  const due = changed >= 3 || (changed > 0 && now - since > 14 * DAY)
  return { changed, due, since }
}

export interface StorageInfo {
  persisted: boolean | null
  usedKB: number
}

function measure(): StorageInfo {
  let bytes = 0
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)!
      if (k.startsWith('saitenblatt.')) bytes += (k.length + (localStorage.getItem(k)?.length ?? 0)) * 2
    }
  } catch {
    /* ignorieren */
  }
  return { persisted: null, usedKB: Math.round(bytes / 1024) }
}

/** Speicherstand, aktualisiert sich bei Änderungen */
export function useStorageInfo(): StorageInfo {
  const [info, setInfo] = useState<StorageInfo>(measure)
  useEffect(() => {
    let alive = true
    const update = () => {
      const base = measure()
      const p = navigator.storage?.persisted?.()
      if (!p) return setInfo(base)
      p.then((persisted) => alive && setInfo({ ...base, persisted })).catch(() => alive && setInfo(base))
    }
    update()
    window.addEventListener(KEEP_EVENT, update)
    window.addEventListener('saitenblatt:songs', update)
    return () => {
      alive = false
      window.removeEventListener(KEEP_EVENT, update)
      window.removeEventListener('saitenblatt:songs', update)
    }
  }, [])
  return info
}

/**
 * Teilen an FreeStrummer (Share Target im Manifest): Der Text kommt als ?title=&text= an.
 * Wird vor dem Start der App aufgerufen, merkt sich den Text und springt zu „Einfügen“.
 */
export function catchSharedText(loc: Location = window.location) {
  const q = new URLSearchParams(loc.search)
  const text = q.get('text') ?? ''
  const title = cleanPageTitle(q.get('title') ?? '')
  if (!text.trim() && !title.trim()) return
  const combined = title && !text.includes(title) ? `${title}\n${text}` : text || title
  try {
    sessionStorage.setItem(SHARED_KEY, combined)
  } catch {
    /* ignorieren */
  }
  // Im Sammelmodus wird direkt gespeichert und zum nächsten Song gesprungen
  history.replaceState(null, '', loc.pathname + (isCollecting() ? '#/sammeln' : '#/einfuegen'))
}

/** Geteilten Text lesen (ohne zu löschen, damit Reacts Doppel-Aufruf im Strict Mode nichts verliert) */
export function peekSharedText(): string {
  try {
    return sessionStorage.getItem(SHARED_KEY) ?? ''
  } catch {
    return ''
  }
}

export function clearSharedText() {
  try {
    sessionStorage.removeItem(SHARED_KEY)
  } catch {
    /* ignorieren */
  }
}

export interface Missing {
  song: Song
  reason: string
  rank: number
}

/**
 * Akkord-Charts, zu denen du noch keinen eigenen Text hast:
 * zuerst „Übe ich“, dann „Kann ich“, dann Songs aus deinen Listen, dann zuletzt angesehene.
 */
export function missingTexts(all: Song[], stats: Stats, lists: SongList[], includeAll = false): Missing[] {
  const own = new Set(all.filter((s) => s.custom).map(groupOf))
  const inList = new Map<string, string>()
  for (const l of lists) for (const id of l.songIds) if (!inList.has(id)) inList.set(id, l.name)

  const out: Missing[] = []
  for (const song of all) {
    if (song.custom || !song.chordsOnly || own.has(groupOf(song))) continue
    const st = stats.status[song.id]
    const list = inList.get(song.id)
    const seen = stats.views[song.id]
    let m: Missing | null = null
    if (st === 'learning') m = { song, reason: 'Übe ich', rank: 0 }
    else if (st === 'mastered') m = { song, reason: 'Kann ich', rank: 1 }
    else if (list) m = { song, reason: `In „${list}“`, rank: 2 }
    else if (seen) m = { song, reason: 'Zuletzt angesehen', rank: 3 }
    else if (includeAll) m = { song, reason: '', rank: 9 }
    if (m) out.push(m)
  }
  // Pro Song-Gruppe nur einen Eintrag (z. B. nicht Original und leichte Version doppelt)
  const seenGroup = new Set<string>()
  return out
    .sort((a, b) => a.rank - b.rank || (stats.views[b.song.id]?.last ?? 0) - (stats.views[a.song.id]?.last ?? 0) || a.song.title.localeCompare(b.song.title, 'de'))
    .filter((m) => {
      const g = groupOf(m.song)
      if (seenGroup.has(g)) return false
      seenGroup.add(g)
      return true
    })
}
