import { useMemo } from 'react'
import { seedSongs } from '../data/songs'
import { useCustomSongs } from './storage'
import type { Song } from '../types'

export function useAllSongs() {
  const custom = useCustomSongs()
  const all = useMemo<Song[]>(() => [...custom.songs, ...seedSongs], [custom.songs])
  return { all, custom }
}
