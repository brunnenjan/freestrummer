import { useCallback, useEffect, useState } from 'react'
import type { Song } from '../types'
import { DIFFICULTIES } from '../types'
import { isList, type SongList } from './lists'
import { markBackup, requestPersist } from './keep'

const KEY = 'saitenblatt.customSongs.v1'

function read(): Song[] {
  try {
    const raw = localStorage.getItem(KEY)
    const data = raw ? JSON.parse(raw) : []
    return Array.isArray(data) ? data.filter(isSong) : []
  } catch {
    return []
  }
}

/** Gibt false zurück, wenn der Browser-Speicher voll oder blockiert ist */
function write(songs: Song[]): boolean {
  let ok = true
  try {
    localStorage.setItem(KEY, JSON.stringify(songs))
  } catch {
    ok = false
  }
  window.dispatchEvent(new Event('saitenblatt:songs'))
  return ok
}

export function isSong(x: unknown): x is Song {
  const s = x as Song
  return (
    !!s &&
    typeof s.id === 'string' &&
    typeof s.title === 'string' &&
    typeof s.source === 'string' &&
    DIFFICULTIES.includes(s.difficulty) &&
    (s.type === 'chords' || s.type === 'tab')
  )
}

export function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'song'
  )
}

/** Eigene Songs aus localStorage, synchron über Tabs hinweg */
export function useCustomSongs() {
  const [songs, setSongs] = useState<Song[]>(read)

  useEffect(() => {
    const sync = () => setSongs(read())
    window.addEventListener('saitenblatt:songs', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('saitenblatt:songs', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const save = useCallback((song: Song) => {
    const list = read()
    const i = list.findIndex((s) => s.id === song.id)
    const next = { ...song, custom: true, updatedAt: Date.now() }
    if (i >= 0) list[i] = next
    else list.push(next)
    requestPersist()
    return write(list)
  }, [])

  const remove = useCallback((id: string) => {
    write(read().filter((s) => s.id !== id))
  }, [])

  const importMany = useCallback((incoming: Song[]) => {
    const list = read()
    for (const s of incoming) {
      const next = { ...s, custom: true, updatedAt: s.updatedAt ?? Date.now() }
      const i = list.findIndex((x) => x.id === s.id)
      if (i >= 0) list[i] = next
      else list.push(next)
    }
    requestPersist()
    return write(list) ? incoming.length : 0
  }, [])

  return { songs, save, remove, importMany }
}

export function exportSongs(songs: Song[], lists: SongList[] = []) {
  const blob = new Blob([JSON.stringify({ app: 'freestrummer', version: 2, songs, lists }, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `freestrummer-songs-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  markBackup()
}

export async function parseImportFile(file: File): Promise<{ songs: Song[]; lists: SongList[] }> {
  const data = JSON.parse(await file.text())
  const list: unknown[] = Array.isArray(data) ? data : Array.isArray(data?.songs) ? data.songs : [data]
  const songs = list.filter(isSong)
  const lists: SongList[] = Array.isArray(data?.lists) ? data.lists.filter(isList) : []
  if (!songs.length && !lists.length) throw new Error('Keine gültigen Songs oder Listen in der Datei gefunden.')
  return { songs, lists }
}

export function useLocalSetting<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem('saitenblatt.' + key)
      return raw === null ? initial : (JSON.parse(raw) as T)
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem('saitenblatt.' + key, JSON.stringify(value))
    } catch {
      /* ignorieren */
    }
  }, [key, value])
  return [value, setValue] as const
}
