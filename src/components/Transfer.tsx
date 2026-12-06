import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAllSongs } from '../lib/songs'
import { useLists } from '../lib/lists'
import { detectFiles } from '../lib/formats'
import { exportChordPro, exportEverything, planImport, restoreSettings, type ImportLine } from '../lib/transfer'

/** Dateien einlesen, Format erkennen, übernehmen – für Import-Seite und Startseite */
export function useFileImport() {
  const { all, custom } = useAllSongs()
  const lists = useLists()
  const [lines, setLines] = useState<ImportLine[]>([])
  const [busy, setBusy] = useState(false)

  const run = async (files: FileList | File[] | null | undefined) => {
    if (!files || !files.length) return
    setBusy(true)
    try {
      const read = await Promise.all([...files].map(async (f) => ({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) })))
      const plan = planImport(await detectFiles(read), all)
      if (plan.songs.length && !custom.importMany(plan.songs)) {
        plan.lines.unshift({ name: '', format: '', ok: false, text: 'Speichern ging nicht: Der Browser-Speicher ist voll oder gesperrt.' })
      }
      if (plan.lists.length) lists.importMany(plan.lists)
      if (Object.keys(plan.settings).length) restoreSettings(plan.settings)
      setLines(plan.lines)
    } finally {
      setBusy(false)
    }
  }
  return { run, lines, busy, clear: () => setLines([]) }
}

export function ImportReport({ lines }: { lines: ImportLine[] }) {
  if (!lines.length) return null
  const ok = lines.filter((l) => l.ok).length
  return (
    <div className="import-report" role="status">
      <p>
        <b>{ok ? `✓ ${ok} ${ok === 1 ? 'Datei' : 'Dateien'} übernommen` : 'Nichts übernommen'}</b>
        {lines.length > ok && ` · ${lines.length - ok} übersprungen`}
      </p>
      <ul>
        {lines.map((l, i) => (
          <li key={i} className={l.ok ? 'ok' : 'skip'}>
            <span className="report-icon" aria-hidden>{l.ok ? '✓' : '–'}</span>
            <span className="report-text">
              {l.songId ? <Link to={`/song/${l.songId}`}>{l.text}</Link> : l.text}
              <small className="muted">
                {l.format && ` ${l.format}`}
                {l.name && ` · ${l.name}`}
              </small>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const ACCEPT = '.json,.cho,.chordpro,.chopro,.crd,.pro,.onsong,.txt,.xml,.zip,.sbp,.song,text/plain,application/json,application/zip,application/xml'

/** Eine Fläche für alle Dateien: Ziehen oder Auswählen, das Format wird erkannt */
export function DropImport() {
  const { run, lines, busy } = useFileImport()
  const ref = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)

  return (
    <section className="drop-section">
      <h2>Dateien importieren</h2>
      <div
        className={'drop-zone' + (over ? ' over' : '')}
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          run(e.dataTransfer.files)
        }}
      >
        <p>
          <b>Dateien hierher ziehen</b> oder{' '}
          <button className="btn primary" onClick={() => ref.current?.click()} disabled={busy}>{busy ? 'Lese …' : 'Dateien auswählen'}</button>
        </p>
        <p className="muted small">
          Erkennt automatisch: Freestrummer-Sicherung, ChordPro (.cho, .pro, .crd), OnSong, OpenSong, OpenLyrics, Songbook-Exporte (JSON),
          Textdateien und ZIP-Archive mit all dem. Mehrere Dateien auf einmal gehen.
        </p>
        <input ref={ref} type="file" multiple accept={ACCEPT} hidden onChange={(e) => {
          run(e.target.files)
          e.target.value = ''
        }} />
      </div>
      <ImportReport lines={lines} />
    </section>
  )
}

/** Sichern: alles in eine Datei, oder als ChordPro für andere Apps */
export function ExportButtons({ compact }: { compact?: boolean }) {
  const { custom } = useAllSongs()
  const { lists } = useLists()
  const [msg, setMsg] = useState('')
  const say = (r: string) => setMsg(r === 'shared' ? 'Geteilt.' : r === 'downloaded' ? 'Datei gespeichert (Downloads).' : '')

  return (
    <div className={'export-buttons' + (compact ? ' compact' : '')}>
      <button className="btn" onClick={async () => say(await exportEverything(custom.songs, lists))}>💾 Alles sichern</button>
      {!compact && (
        <button className="btn" disabled={!custom.songs.length} onClick={async () => say(await exportChordPro(custom.songs))}>
          ChordPro-Dateien (für andere Apps)
        </button>
      )}
      {msg && <span className="muted">{msg}</span>}
    </div>
  )
}

/** Lesezeichen für den Computer: markierten Text einer Webseite an Freestrummer schicken */
export function Bookmarklet() {
  const ref = useRef<HTMLAnchorElement>(null)
  const app = window.location.origin + window.location.pathname
  const code =
    'javascript:(()=>{let t=String(getSelection()).trim();' +
    "if(!t){const p=[...document.querySelectorAll('pre')].sort((a,b)=>b.innerText.length-a.innerText.length)[0];t=p?p.innerText.trim():''}" +
    "if(!t){alert('Markiere zuerst das Akkordblatt auf der Seite.');return}" +
    `window.open(${JSON.stringify(app)}+'?title='+encodeURIComponent(document.title)+'&text='+encodeURIComponent(t),'freestrummer')})()`
  // React mag keine javascript:-Links im JSX, deshalb direkt setzen
  useEffect(() => {
    ref.current?.setAttribute('href', code)
  }, [code])

  return (
    <section className="bookmarklet">
      <h2>Von Webseiten übernehmen (Computer)</h2>
      <p className="muted">
        Zieh diesen Knopf in deine Lesezeichenleiste:{' '}
        <a ref={ref} className="btn bookmarklet-btn" onClick={(e) => e.preventDefault()} draggable>
          🎸 An Freestrummer
        </a>
      </p>
      <ol className="muted">
        <li>Öffne ein Akkordblatt auf einer Webseite, die du nutzt.</li>
        <li>Markiere den Text (oder nichts, dann wird der größte Textblock genommen).</li>
        <li>Klick auf das Lesezeichen „🎸 An Freestrummer“: Das Blatt landet hier unter „Einfügen“, du prüfst und speicherst.</li>
      </ol>
      <p className="muted small">
        Das ist dasselbe wie Kopieren und Einfügen, nur schneller. Es läuft nur, wenn du klickst, und speichert nur bei dir. Viele Seiten
        erlauben das Speichern nur für den privaten Gebrauch.
      </p>
    </section>
  )
}
