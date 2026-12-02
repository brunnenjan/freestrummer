export type Difficulty = 'beginner' | 'intermediate' | 'advanced'
export type SongType = 'chords' | 'tab'

export interface Song {
  /** Eindeutige ID, wird auch in der URL verwendet (nur a-z, 0-9, -) */
  id: string
  title: string
  /** Komponist:in / Herkunft, z. B. "Traditionell (USA)" */
  artist: string
  difficulty: Difficulty
  type: SongType
  key?: string
  capo?: number
  tuning?: string
  timeSignature?: string
  /** Kurze Hinweise zum Spielen (Anschlag, Picking, Tempo …) */
  notes?: string
  /** Akkordblatt im ChordPro-Stil ([Am]Text) oder ASCII-Tab */
  source: string
  /** true für Songs, die Nutzer:innen selbst angelegt haben */
  custom?: boolean
  updatedAt?: number
}

export const DIFFICULTIES: Difficulty[] = ['beginner', 'intermediate', 'advanced']

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  beginner: 'Einsteiger',
  intermediate: 'Fortgeschritten',
  advanced: 'Profi',
}

export const TYPE_LABEL: Record<SongType, string> = {
  chords: 'Akkorde',
  tab: 'Fingerstyle',
}
