// Empfehlungen: welche Songs passen zu Level, bekannten Akkorden und Fortschritt?
import type { Song } from '../types'
import { DIFFICULTIES } from '../types'
import { canonical, simplifyChord } from './chords'
import { chordsOfSong } from './parse'
import type { Profile, Stats } from './profile'
import { artistName, groupOf } from './songs'

export interface Rec {
  song: Song
  score: number
  reasons: string[]
  missing: string[] // Akkorde, die man noch lernen müsste
  levelDiff: number
}

export interface Recommendations {
  playNow: Rec[]
  oneNewChord: Rec[]
  challenge: Rec[]
  nextLevel: Rec[]
  similar: Rec[]
  unlockChords: { chord: string; songs: Song[] }[]
}

const chordCache = new Map<string, string[]>()
export function songChords(song: Song): string[] {
  const key = song.id + ':' + song.source.length
  let c = chordCache.get(key)
  if (!c) {
    c = [...new Set(chordsOfSong(song).map(canonical))]
    chordCache.set(key, c)
  }
  return c
}

/** Akkorde, die man für den Song noch nicht kann (vereinfachte Varianten zählen als bekannt) */
export function missingChords(song: Song, known: Set<string>): string[] {
  return songChords(song).filter((c) => !known.has(c) && !known.has(canonical(simplifyChord(c))))
}

export function evaluate(song: Song, profile: Profile, stats: Stats, known: Set<string>): Rec {
  const level = DIFFICULTIES.indexOf(profile.level)
  const d = DIFFICULTIES.indexOf(song.difficulty) - level
  const missing = missingChords(song, known)
  const reasons: string[] = []
  let score = 100

  if (d === 0) reasons.push('passt zu deinem Level')
  else if (d === 1) reasons.push('eine Stufe über deinem Level')
  else if (d < 0) reasons.push('leichter als dein Level – gut zum Festigen')
  score -= d > 0 ? d * 30 : -d * 12

  const total = songChords(song).length
  if (total && !missing.length) {
    reasons.push(total === 1 ? 'du kennst den Akkord' : `du kennst alle ${total} Akkorde`)
    score += 10
  } else if (missing.length) {
    reasons.push(`neu: ${missing.join(', ')}`)
    score -= missing.length * 18
  }

  if (!profile.types.includes(song.type)) score -= 25
  const st = stats.status[song.id]
  if (st === 'learning') {
    reasons.unshift('du übst ihn gerade')
    score += 20
  }
  if (st === 'mastered') score -= 80
  if (!stats.views[song.id]) {
    score += 6
  }
  return { song, score, reasons, missing, levelDiff: d }
}

export function recommend(all: Song[], profile: Profile, stats: Stats, favoriteIds: string[]): Recommendations {
  const known = new Set(profile.knownChords.map(canonical))
  const recs = all.map((s) => evaluate(s, profile, stats, known))
  const open = recs.filter((r) => stats.status[r.song.id] !== 'mastered' && profile.types.includes(r.song.type))
  const byScore = (a: Rec, b: Rec) => b.score - a.score

  const playNow = open.filter((r) => !r.missing.length && r.levelDiff <= 0).sort(byScore)
  const oneNewChord = open.filter((r) => r.missing.length === 1 && r.levelDiff <= 1).sort(byScore)
  const challenge = open.filter((r) => r.levelDiff === 1 && r.missing.length <= 2).sort(byScore)

  // Nächste Stufe: höhere Version von Songs, die man kann, übt oder mag
  const engaged = new Set([
    ...Object.keys(stats.status),
    ...favoriteIds,
  ])
  const nextLevel: Rec[] = []
  for (const id of engaged) {
    const base = all.find((s) => s.id === id)
    if (!base) continue
    const lvl = DIFFICULTIES.indexOf(base.difficulty)
    const up = all
      .filter((s) => groupOf(s) === groupOf(base) && DIFFICULTIES.indexOf(s.difficulty) > lvl && stats.status[s.id] !== 'mastered')
      .sort((a, b) => DIFFICULTIES.indexOf(a.difficulty) - DIFFICULTIES.indexOf(b.difficulty))[0]
    if (up && !nextLevel.some((r) => r.song.id === up.id)) {
      const r = evaluate(up, profile, stats, known)
      r.reasons.unshift(`nächste Stufe von „${base.title}“`)
      nextLevel.push(r)
    }
  }

  // Ähnlich: gleicher Interpret oder gleiche Art wie Favoriten / geübte Songs
  const liked = all.filter((s) => engaged.has(s.id))
  const likedArtists = new Set(liked.map((s) => artistName(s.artist)))
  const likedGroups = new Set(liked.map(groupOf))
  const similar = open
    .filter((r) => !engaged.has(r.song.id) && !likedGroups.has(groupOf(r.song)) && likedArtists.has(artistName(r.song.artist)))
    .map((r) => ({ ...r, reasons: [`auch von ${artistName(r.song.artist)}`, ...r.reasons] }))
    .sort(byScore)

  // Welche neuen Akkorde schalten die meisten Songs frei?
  const unlock = new Map<string, Song[]>()
  for (const r of open) {
    if (r.missing.length === 1 && r.levelDiff <= 1) {
      const c = r.missing[0]
      unlock.set(c, [...(unlock.get(c) ?? []), r.song])
    }
  }
  const unlockChords = [...unlock.entries()]
    .map(([chord, songs]) => ({ chord, songs }))
    .sort((a, b) => b.songs.length - a.songs.length)
    .slice(0, 6)

  return { playNow, oneNewChord, challenge, nextLevel, similar, unlockChords }
}
