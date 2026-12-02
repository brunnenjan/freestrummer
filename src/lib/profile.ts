import { useCallback, useEffect, useState } from 'react'
import type { Difficulty, SongType } from '../types'
import type { VoiceType } from './voice'

export type SongStatus = 'learning' | 'mastered'

export interface Profile {
  onboarded: boolean
  level: Difficulty
  knownChords: string[]
  types: SongType[]
  leftHanded: boolean
  /** Stimmlage fürs Singen */
  voice?: VoiceType
  /** eigener bequemer Bereich, z. B. 'A2' … 'E4' (überschreibt die Stimmlage) */
  voiceLow?: string
  voiceHigh?: string
}

export interface Stats {
  status: Record<string, SongStatus>
  views: Record<string, { count: number; last: number }>
}

const PROFILE_KEY = 'saitenblatt.profile.v1'
const STATS_KEY = 'saitenblatt.stats.v1'

const defaultProfile: Profile = {
  onboarded: false,
  level: 'beginner',
  knownChords: [],
  types: ['chords', 'tab'],
  leftHanded: false,
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback
  } catch {
    return fallback
  }
}

function save(key: string, value: unknown, event: string) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignorieren */
  }
  window.dispatchEvent(new Event(event))
}

function useStored<T>(key: string, fallback: T, event: string) {
  const [value, setValue] = useState<T>(() => load(key, fallback))
  useEffect(() => {
    const sync = () => setValue(load(key, fallback))
    window.addEventListener(event, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(event, sync)
      window.removeEventListener('storage', sync)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, event])
  const update = useCallback(
    (fn: (v: T) => T) => save(key, fn(load(key, fallback)), event),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, event],
  )
  return [value, update] as const
}

export function useProfile() {
  const [profile, update] = useStored<Profile>(PROFILE_KEY, defaultProfile, 'saitenblatt:profile')
  const setProfile = useCallback((patch: Partial<Profile>) => update((p) => ({ ...p, ...patch })), [update])
  const toggleChord = useCallback(
    (chord: string) =>
      update((p) => ({
        ...p,
        knownChords: p.knownChords.includes(chord) ? p.knownChords.filter((c) => c !== chord) : [...p.knownChords, chord],
      })),
    [update],
  )
  const addChords = useCallback(
    (chords: string[]) => update((p) => ({ ...p, knownChords: [...new Set([...p.knownChords, ...chords])] })),
    [update],
  )
  return { profile, setProfile, toggleChord, addChords }
}

export function useStats() {
  const [stats, update] = useStored<Stats>(STATS_KEY, { status: {}, views: {} }, 'saitenblatt:stats')
  const recordView = useCallback(
    (id: string) =>
      update((s) => ({
        ...s,
        views: { ...s.views, [id]: { count: (s.views[id]?.count ?? 0) + 1, last: Date.now() } },
      })),
    [update],
  )
  const setStatus = useCallback(
    (id: string, status: SongStatus | null) =>
      update((s) => {
        const next = { ...s.status }
        if (status) next[id] = status
        else delete next[id]
        return { ...s, status: next }
      }),
    [update],
  )
  return { stats, recordView, setStatus }
}
