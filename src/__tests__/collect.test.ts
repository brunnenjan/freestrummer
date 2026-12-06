import { describe, expect, it } from 'vitest'
import type { Song } from '../types'
import { assignSheet, cleanPageTitle, searchUrl, songFromSheet } from '../lib/collect'
import { parsePastedSheet } from '../lib/importSheet'

// Alle Texte erfunden
const chart = (id: string, title: string, artist: string, extra: Partial<Song> = {}): Song =>
  ({ id, title, artist, difficulty: 'beginner', type: 'chords', source: '', chordsOnly: true, ...extra }) as Song

const wonderwall = chart('wonderwall', 'Wonderwall', 'Oasis (Text/Musik: Noel Gallagher)', { key: 'Em', capo: 2, vocalRange: ['B3', 'E5'] })
const hallelujah = chart('hallelujah', 'Hallelujah', 'Leonard Cohen')
const other = chart('perfect', 'Perfect', 'Ed Sheeran')

describe('cleanPageTitle', () => {
  it('entfernt Seitennamen', () => {
    expect(cleanPageTitle('WONDERWALL CHORDS by Oasis @ Ultimate-Guitar.Com')).toBe('WONDERWALL CHORDS by Oasis')
    expect(cleanPageTitle('Hallelujah Chords | Leonard Cohen | Some Tabs Site')).toBe('Hallelujah Chords')
    expect(cleanPageTitle('Hallelujah - Leonard Cohen - Akkorde.de')).toBe('Hallelujah - Leonard Cohen')
    expect(cleanPageTitle('Oasis - Wonderwall')).toBe('Oasis - Wonderwall')
  })
})

describe('assignSheet', () => {
  const sheet = (head: string) => parsePastedSheet(`${head}\nEm7      G\nErfundene Zeile\nDsus4    A7sus4\nNoch eine erfundene Zeile`)

  it('ordnet über den Seitentitel dem Song in der Warteschlange zu', () => {
    const p = sheet(cleanPageTitle('WONDERWALL CHORDS by Oasis @ Ultimate-Guitar.Com'))
    const a = assignSheet(p, [hallelujah, wonderwall], [hallelujah, wonderwall, other], hallelujah)
    expect(a).toMatchObject({ how: 'match', base: wonderwall })
    const song = songFromSheet(p, a)
    // Schreibweise aus der Bibliothek statt „WONDERWALL“
    expect(song).toMatchObject({ title: 'Wonderwall', group: 'wonderwall', version: 'Mit Text' })
  })

  it('ohne erkannten Titel: der aktuelle Song', () => {
    const p = parsePastedSheet('Em7      G\nErfundene Zeile\nDsus4    A7sus4\nNoch eine')
    expect(assignSheet(p, [wonderwall], [wonderwall], wonderwall)).toMatchObject({ how: 'current', base: wonderwall })
  })

  it('fremder Titel, der nicht in der Bibliothek ist: eigener Song, nicht falsch zugeordnet', () => {
    const p = sheet('Ganz Anderes Lied Chords by Niemand')
    expect(assignSheet(p, [wonderwall], [wonderwall], wonderwall)).toEqual({ how: 'none' })
  })

  it('Suche nutzt Titel und Hauptinterpret', () => {
    expect(decodeURIComponent(searchUrl(wonderwall))).toContain('q=Wonderwall Oasis chords')
  })
})
