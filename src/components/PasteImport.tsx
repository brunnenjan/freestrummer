import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Song } from '../types'
import { DIFFICULTIES, DIFFICULTY_LABEL } from '../types'
import { useAllSongs } from '../lib/songs'
import { slugify } from '../lib/storage'
import { buildImportedSong, findLibraryMatch, freeId, parsePastedSheet } from '../lib/importSheet'
import { SongContent } from './SongContent'
import { PrivateNotice } from './Legal'

/**
 * Akkordblatt einfügen → eigener Song (nur lokal gespeichert).
 * Mit `base` (Songseite) wird es eine eigene Version dieses Songs, ohne `base` sucht es selbst nach dem passenden Bibliothek-Song.
 */
const canReadClipboard = typeof navigator !== 'undefined' && !!navigator.clipboard?.readText

export function PasteImport({
  base,
  onCancel,
  autoFocus,
  initialText = '',
}: {
  base?: Song
  onCancel?: () => void
  autoFocus?: boolean
  initialText?: string
}) {
  const { all, custom } = useAllSongs()
  const navigate = useNavigate()
  const [text, setText] = useState(initialText)
  const [clipMsg, setClipMsg] = useState('')
  const [saveError, setSaveError] = useState('')
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [difficulty, setDifficulty] = useState<Song['difficulty'] | ''>('')
  const [linkToLibrary, setLinkToLibrary] = useState(true)

  const parsed = useMemo(() => (text.trim() ? parsePastedSheet(text) : null), [text])
  const match = base ?? (linkToLibrary ? findLibraryMatch(all, title || parsed?.title, artist || parsed?.artist) : undefined)
  const song = useMemo(
    () =>
      parsed
        ? buildImportedSong(parsed, match, {
            ...(title ? { title } : {}),
            ...(artist ? { artist } : {}),
            ...(difficulty ? { difficulty } : {}),
          })
        : null,
    [parsed, match, title, artist, difficulty],
  )
  const looksEmpty = parsed && parsed.chordLines === 0 && parsed.type === 'chords'

  const save = () => {
    if (!song) return
    const id = freeId(all, song.title, slugify)
    if (!custom.save({ ...song, id })) {
      setSaveError('Speichern ging nicht: Der Browser-Speicher ist voll oder gesperrt. Sichere deine Songs und lösche alte, die du nicht mehr brauchst.')
      return
    }
    navigate(`/song/${id}`)
  }

  const fromClipboard = async () => {
    setClipMsg('')
    try {
      const t = await navigator.clipboard.readText()
      if (t.trim()) setText(t)
      else setClipMsg('Die Zwischenablage ist leer. Kopiere zuerst das Akkordblatt.')
    } catch {
      setClipMsg('Kein Zugriff auf die Zwischenablage. Tipp ins Feld und füge mit ⌘V / Strg+V ein (am Handy: lange drücken → Einsetzen).')
    }
  }

  return (
    <div className="paste-import">
      {canReadClipboard && (
        <div className="clip-row">
          <button type="button" className="btn primary" onClick={fromClipboard}>📋 Aus Zwischenablage einfügen</button>
          <span className="muted">oder unten ins Feld einfügen</span>
        </div>
      )}
      {clipMsg && <p className="warn-text" role="status">{clipMsg}</p>}
      <label className="field">
        <span className="sr-only">Akkordblatt</span>
        <textarea
          className="source"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={base ? 10 : 14}
          spellCheck={false}
          autoFocus={autoFocus}
          placeholder={
            'Akkordblatt hier einfügen (⌘V / Strg+V), z. B.:\n\n[Verse 1]\nG            D\nErste Zeile vom Text\nEm           C\nZweite Zeile …'
          }
        />
      </label>

      {parsed && (
        <div className="import-found">
          {parsed.found.length > 0 && <p className="muted">✓ Erkannt: {parsed.found.join(' · ')}</p>}
          {looksEmpty && (
            <p className="warn-text">Keine Akkorde gefunden. Füge das Blatt mit den Akkordzeilen ein (Akkorde über dem Text oder [G]Text).</p>
          )}

          {!base && (
            <div className="field-row">
              <label className="field grow">
                Titel
                <input value={title || parsed.title || ''} onChange={(e) => setTitle(e.target.value)} placeholder="Titel" />
              </label>
              <label className="field grow">
                Interpret
                <input value={artist || parsed.artist || ''} onChange={(e) => setArtist(e.target.value)} placeholder="Interpret" />
              </label>
              <label className="field">
                Level
                <select value={difficulty || song?.difficulty} onChange={(e) => setDifficulty(e.target.value as Song['difficulty'])}>
                  {DIFFICULTIES.map((d) => <option key={d} value={d}>{DIFFICULTY_LABEL[d]}</option>)}
                </select>
              </label>
            </div>
          )}

          {!base && findLibraryMatch(all, title || parsed.title, artist || parsed.artist) && (
            <label className="check">
              <input type="checkbox" checked={linkToLibrary} onChange={(e) => setLinkToLibrary(e.target.checked)} />
              Mit „{findLibraryMatch(all, title || parsed.title, artist || parsed.artist)!.title}“ aus der Bibliothek verbinden (Genre, Album, Stimmumfang)
            </label>
          )}

          <div className="form-actions">
            <button className="btn primary" onClick={save} disabled={!song || !!looksEmpty}>
              {match ? 'Als meine Version speichern' : 'Song speichern'}
            </button>
            {onCancel && <button className="btn" onClick={onCancel}>Abbrechen</button>}
          </div>
          {saveError && <p className="error" role="alert">{saveError}</p>}

          {song && !looksEmpty && (
            <details className="import-preview">
              <summary>Vorschau</summary>
              <div className="preview-card" style={{ ['--song-font' as string]: '15px' }}>
                <SongContent song={song} />
              </div>
            </details>
          )}
        </div>
      )}

      <PrivateNotice compact />
    </div>
  )
}
