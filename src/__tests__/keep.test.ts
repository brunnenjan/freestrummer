import { describe, expect, it } from 'vitest'
import type { Song } from '../types'
import { backupStatus, missingTexts } from '../lib/keep'

const song = (id: string, extra: Partial<Song> = {}): Song =>
  ({ id, title: id, artist: 'X', source: '', difficulty: 'beginner', type: 'chords', ...extra }) as Song

describe('backupStatus', () => {
  const now = Date.UTC(2026, 11, 6)
  it('erinnert ab drei neuen Songs', () => {
    const songs = [1, 2, 3].map((i) => song('s' + i, { updatedAt: now - i }))
    expect(backupStatus(songs, now - 1000, now)).toMatchObject({ changed: 3, due: true })
  })
  it('erinnert bei einem Song erst nach zwei Wochen', () => {
    const songs = [song('a', { updatedAt: now - 10 })]
    expect(backupStatus(songs, now - 1000, now).due).toBe(false)
    expect(backupStatus(songs, now - 15 * 864e5, now).due).toBe(true)
  })
  it('ohne Änderungen keine Erinnerung', () => {
    expect(backupStatus([song('a', { updatedAt: 5 })], 10, now).due).toBe(false)
  })
})

describe('missingTexts', () => {
  const all = [
    song('wonderwall', { chordsOnly: true }),
    song('wonderwall-leicht', { chordsOnly: true, group: 'wonderwall' }),
    song('hallelujah', { chordsOnly: true }),
    song('perfect', { chordsOnly: true }),
    song('volkslied'),
    song('eigen-perfect', { custom: true, group: 'perfect' }),
  ]
  const stats = {
    status: { wonderwall: 'learning' as const, 'wonderwall-leicht': 'learning' as const, perfect: 'learning' as const },
    views: { volkslied: { count: 1, last: 1 } },
  }
  const lists = [{ id: 'favoriten', name: 'Favoriten', songIds: ['hallelujah'], createdAt: 0 }]

  it('zeigt geübte und gelistete Charts ohne eigenen Text, je Gruppe einmal', () => {
    const m = missingTexts(all, stats, lists)
    expect(m.map((x) => x.song.id)).toEqual(['wonderwall', 'hallelujah'])
    expect(m[1].reason).toBe('In „Favoriten“')
  })
  it('mit „alle“ auch Charts ohne Bezug, aber nie gemeinfreie Songs oder schon eingefügte', () => {
    const ids = missingTexts([...all, song('other', { chordsOnly: true })], stats, lists, true).map((x) => x.song.id)
    expect(ids).toContain('other')
    expect(ids).not.toContain('volkslied')
    expect(ids).not.toContain('perfect')
  })
})
