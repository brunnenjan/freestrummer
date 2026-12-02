import { useMemo } from 'react'
import { seedSongs } from '../data/songs'
import { useCustomSongs } from './storage'
import type { Song } from '../types'
import { basicGenres, DIFFICULTIES } from '../types'

export const groupOf = (s: Song) => s.group ?? s.id

export function useAllSongs() {
  const custom = useCustomSongs()
  const all = useMemo<Song[]>(
    () => [...custom.songs.map((s) => (s.genre ? { ...s, genre: basicGenres(s.genre) } : s)), ...seedSongs],
    [custom.songs],
  )
  return { all, custom }
}

/** Alle Versionen eines Songs, nach Schwierigkeit sortiert */
export function versionsOf(all: Song[], song: Song): Song[] {
  const g = groupOf(song)
  return all
    .filter((s) => groupOf(s) === g)
    .sort((a, b) => DIFFICULTIES.indexOf(a.difficulty) - DIFFICULTIES.indexOf(b.difficulty))
}

export interface SongGroup {
  key: string
  title: string
  artist: string
  versions: Song[]
}

/** Fasst Versionen zu einem Eintrag zusammen (für die Such-Liste) */
export function groupSongs(songs: Song[]): SongGroup[] {
  const map = new Map<string, SongGroup>()
  for (const s of songs) {
    const k = groupOf(s)
    const g = map.get(k)
    if (g) g.versions.push(s)
    else map.set(k, { key: k, title: s.title, artist: s.artist, versions: [s] })
  }
  for (const g of map.values()) {
    g.versions.sort((a, b) => DIFFICULTIES.indexOf(a.difficulty) - DIFFICULTIES.indexOf(b.difficulty))
  }
  return [...map.values()]
}

/** Klartext-Suche: ignoriert Groß-/Kleinschreibung und Akzente */
export function norm(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss')
}

export function matches(haystack: string, query: string): boolean {
  const h = norm(haystack)
  return norm(query).split(/\s+/).filter(Boolean).every((w) => h.includes(w))
}

/** Kurzname für die Interpreten-Liste: "John Newton (Text, 1779) · Traditionell" → "John Newton" */
export function artistName(artist: string): string {
  return artist.split('·')[0].replace(/\(.*?\)/g, '').trim() || artist
}

/** Link zur Interpreten-Seite */
export const artistPath = (artist: string) => `/interpret/${encodeURIComponent(artistName(artist))}`

/** Alle Songs eines Interpreten (exakter Vergleich des Hauptnamens) */
export function songsByArtist(all: Song[], name: string): Song[] {
  const n = norm(name)
  return all.filter((s) => norm(artistName(s.artist)) === n)
}
