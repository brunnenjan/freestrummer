import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Song } from '../types'
import { useAllSongs } from '../lib/songs'
import { slugify } from '../lib/storage'
import { buildImportedSong, findLibraryMatch, freeId, parsePastedSheet } from '../lib/importSheet'
import { PasteImport } from '../components/PasteImport'
import { BackupReminder, MissingTexts, StorageLine } from '../components/Keep'
import { clearSharedText, peekSharedText } from '../lib/keep'

export function Import() {
  const { all, custom } = useAllSongs()
  const fileRef = useRef<HTMLInputElement>(null)
  const [done, setDone] = useState<Song[]>([])
  const [error, setError] = useState('')
  const [shared] = useState(peekSharedText)
  useEffect(() => clearSharedText(), [])

  // Mehrere ChordPro- oder Textdateien auf einmal
  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return
    setError('')
    const taken = [...all]
    const saved: Song[] = []
    for (const f of [...files]) {
      try {
        const text = await f.text()
        const p = parsePastedSheet(text)
        if (!p.title) p.title = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ')
        if (!p.chordLines && p.type === 'chords') continue
        const song = buildImportedSong(p, findLibraryMatch(all, p.title, p.artist))
        const id = freeId(taken, song.title, slugify)
        const next = { ...song, id, custom: true }
        taken.push(next)
        saved.push(next)
      } catch {
        /* Datei überspringen */
      }
    }
    if (saved.length) custom.importMany(saved)
    else setError('In den Dateien wurden keine Akkordblätter gefunden.')
    setDone(saved)
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <main className="page import-page">
      <h1>Song einfügen</h1>
      <p className="muted">
        Akkordblatt kopieren, hier einfügen, speichern – fertig. Titel, Interpret, Kapo, Tonart und Abschnitte werden erkannt. Gibt es den Song schon
        als Akkord-Chart, wird deine Version damit verbunden.
      </p>

      {shared && <p className="notice" role="status">📲 Von einer anderen App geteilt. Prüf kurz die Vorschau und speichere.</p>}
      <PasteImport autoFocus={!shared} initialText={shared} />

      <BackupReminder />
      <MissingTexts />

      <section className="import-files">
        <h2>Dateien importieren</h2>
        <p className="muted">ChordPro-Dateien (.cho, .chordpro, .pro, .crd) oder Textdateien – auch mehrere auf einmal.</p>
        <button className="btn" onClick={() => fileRef.current?.click()}>Dateien auswählen …</button>
        <input
          ref={fileRef}
          type="file"
          multiple
          accept=".cho,.chordpro,.chopro,.pro,.crd,.txt,text/plain"
          hidden
          onChange={(e) => onFiles(e.target.files)}
        />
        {done.length > 0 && (
          <div className="notice" role="status">
            {done.length} {done.length === 1 ? 'Song' : 'Songs'} importiert:
            <ul>
              {done.map((s) => <li key={s.id}><Link to={`/song/${s.id}`}>{s.title}</Link>{s.group ? ' · mit Bibliothek verbunden' : ''}</li>)}
            </ul>
          </div>
        )}
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section className="import-share">
        <h2>Vom Handy teilen</h2>
        <p className="muted">
          Leg Freestrummer auf den Home-Bildschirm (im Browser-Menü „Zum Startbildschirm hinzufügen“). Danach kannst du auf Android in jeder App
          markierten Text über <b>Teilen → Freestrummer</b> direkt hierher schicken. Auf dem iPhone geht das nicht: Dort kopierst du den Text und
          tippst oben auf „Aus Zwischenablage einfügen“.
        </p>
      </section>

      <StorageLine />
      <p className="muted">
        Lieber selbst schreiben? <Link to="/neu">Song von Hand anlegen</Link> · Sichern und Wiederherstellen findest du auf der Startseite unter
        „Meine Songs“.
      </p>
    </main>
  )
}
