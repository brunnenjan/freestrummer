import { useCallback, useEffect, useState } from 'react'

export interface SongList {
  id: string
  name: string
  songIds: string[]
  createdAt: number
}

const KEY = 'saitenblatt.lists.v1'
export const FAVORITES_ID = 'favoriten'

function read(): SongList[] {
  let lists: SongList[] = []
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    if (Array.isArray(data)) lists = data.filter(isList)
  } catch {
    /* leer starten */
  }
  if (!lists.some((l) => l.id === FAVORITES_ID)) {
    lists.unshift({ id: FAVORITES_ID, name: 'Favoriten', songIds: [], createdAt: 0 })
  }
  return lists
}

function write(lists: SongList[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(lists))
  } catch {
    /* Speicher voll oder blockiert */
  }
  window.dispatchEvent(new Event('saitenblatt:lists'))
}

export function isList(x: unknown): x is SongList {
  const l = x as SongList
  return !!l && typeof l.id === 'string' && typeof l.name === 'string' && Array.isArray(l.songIds)
}

export function useLists() {
  const [lists, setLists] = useState<SongList[]>(read)

  useEffect(() => {
    const sync = () => setLists(read())
    window.addEventListener('saitenblatt:lists', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('saitenblatt:lists', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const update = useCallback((fn: (lists: SongList[]) => SongList[]) => write(fn(read())), [])

  const create = useCallback((name: string, songIds: string[] = []) => {
    const id = 'liste-' + Date.now().toString(36)
    update((ls) => [...ls, { id, name: name.trim() || 'Neue Liste', songIds, createdAt: Date.now() }])
    return id
  }, [update])

  const rename = useCallback(
    (id: string, name: string) => update((ls) => ls.map((l) => (l.id === id ? { ...l, name: name.trim() || l.name } : l))),
    [update],
  )

  const remove = useCallback(
    (id: string) => update((ls) => ls.filter((l) => l.id !== id || l.id === FAVORITES_ID)),
    [update],
  )

  const toggleSong = useCallback(
    (id: string, songId: string) =>
      update((ls) =>
        ls.map((l) =>
          l.id !== id
            ? l
            : { ...l, songIds: l.songIds.includes(songId) ? l.songIds.filter((s) => s !== songId) : [...l.songIds, songId] },
        ),
      ),
    [update],
  )

  const move = useCallback(
    (id: string, index: number, delta: number) =>
      update((ls) =>
        ls.map((l) => {
          if (l.id !== id) return l
          const ids = [...l.songIds]
          const j = index + delta
          if (j < 0 || j >= ids.length) return l
          ;[ids[index], ids[j]] = [ids[j], ids[index]]
          return { ...l, songIds: ids }
        }),
      ),
    [update],
  )

  const importMany = useCallback(
    (incoming: SongList[]) =>
      update((ls) => {
        const next = [...ls]
        for (const l of incoming) {
          const i = next.findIndex((x) => x.id === l.id)
          if (i >= 0) next[i] = { ...next[i], name: l.name, songIds: [...new Set([...next[i].songIds, ...l.songIds])] }
          else next.push(l)
        }
        return next
      }),
    [update],
  )

  return { lists, create, rename, remove, toggleSong, move, importMany }
}
