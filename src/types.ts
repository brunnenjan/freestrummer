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
  /** Tempo in Schlägen pro Minute (Startwert fürs Metronom) */
  tempo?: number
  /**
   * Versionen desselben Songs in verschiedenen Schwierigkeiten teilen sich eine group,
   * z. B. 'amazing-grace'. Ohne Angabe ist die group gleich der id.
   */
  group?: string
  /** Kurzer Name der Version, z. B. "Einfache Akkorde" oder "Fingerstyle-Solo" */
  version?: string
  /** Ein oder mehrere Genres aus GENRES */
  genre?: Genre[]
  /** Album (Pop) bzw. Sammlung/Liederbuch (Traditionals, Klassik) */
  album?: string
  /** Erscheinungs- bzw. Entstehungsjahr (ungefähr) */
  year?: number
  /**
   * Melodie-Umfang der Gesangsstimme in der notierten Tonart (wissenschaftliche Notation),
   * z. B. ['D4', 'D5']. Männer singen notierte Melodien üblicherweise eine Oktave tiefer –
   * das berücksichtigt die Stimm-Logik automatisch.
   */
  vocalRange?: [string, string]
  /** Akkord-Chart ohne Liedtext (urheberrechtlich geschützte Songs) */
  chordsOnly?: boolean
  /** Kurze Hinweise zum Spielen (Anschlag, Picking, Tempo …) */
  notes?: string
  /** Akkordblatt im ChordPro-Stil ([Am]Text) oder ASCII-Tab */
  source: string
  /** true für Songs, die Nutzer:innen selbst angelegt haben */
  custom?: boolean
  updatedAt?: number
}

export const GENRES = [
  'Pop',
  'Rock',
  'Folk',
  'Country',
  'Soul & Blues',
  'Gospel',
  'Volkslied',
  'Weihnachten',
  'Klassik',
] as const
export type Genre = (typeof GENRES)[number]

/** Ältere, feinere Genres (z. B. in importierten eigenen Songs) auf die Grundtypen abbilden */
const GENRE_ALIASES: Record<string, Genre> = {
  'Singer-Songwriter': 'Pop', Reggae: 'Pop', Indie: 'Rock', 'Irish & Celtic': 'Folk', Shanty: 'Folk',
  Soul: 'Soul & Blues', Blues: 'Soul & Blues', 'Gospel & Spiritual': 'Gospel', Kinderlied: 'Volkslied',
  Etüde: 'Klassik', 'Flamenco & Spanisch': 'Klassik',
}
export function basicGenres(genres: readonly string[] | undefined): Genre[] | undefined {
  if (!genres) return undefined
  const out = genres
    .map((g) => ((GENRES as readonly string[]).includes(g) ? (g as Genre) : GENRE_ALIASES[g]))
    .filter((g): g is Genre => !!g)
  return [...new Set(out)]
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
