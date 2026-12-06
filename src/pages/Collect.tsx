import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAllSongs } from '../lib/songs'
import { useStats } from '../lib/profile'
import { useLists } from '../lib/lists'
import { slugify, useLocalSetting } from '../lib/storage'
import { clearSharedText, missingTexts, peekSharedText } from '../lib/keep'
import { freeId, parsePastedSheet } from '../lib/importSheet'
import { assignSheet, markCollecting, searchUrl, songFromSheet } from '../lib/collect'
import { Bookmarklet } from '../components/Transfer'
import { PrivateNotice } from '../components/Legal'

const canReadClipboard = typeof navigator !== 'undefined' && !!navigator.clipboard?.readText

interface Saved {
  id: string
  title: string
  linked: boolean
}

/** Sammelmodus: ein Song nach dem anderen – suchen, übernehmen, automatisch speichern, weiter */
export function Collect() {
  const { all, custom } = useAllSongs()
  const { stats } = useStats()
  const { lists } = useLists()
  const [skipped, setSkipped] = useLocalSetting<string[]>('collect.skip', [])
  const [allCharts, setAllCharts] = useLocalSetting<boolean>('collect.all', false)
  const [saved, setSaved] = useState<Saved[]>([])
  const [msg, setMsg] = useState('')
  const [text, setText] = useState('')
  const [shared] = useState(peekSharedText)
  const handled = useRef(false)

  const missing = missingTexts(all, stats, lists, allCharts)
  const queue = missing.filter((m) => !skipped.includes(m.song.id))
  const current = queue[0]?.song

  useEffect(() => {
    markCollecting()
    document.title = 'Texte sammeln – Freestrummer'
  }, [])

  const process = (raw: string) => {
    setMsg('')
    const p = parsePastedSheet(raw)
    if (!p.chordLines && p.type === 'chords') {
      setMsg('Keine Akkorde erkannt. Markiere das ganze Akkordblatt mit den Akkordzeilen und versuch es nochmal.')
      return
    }
    const a = assignSheet(p, queue.map((m) => m.song), all, current)
    const song = songFromSheet(p, a)
    const id = freeId(all, song.title, slugify)
    if (!custom.save({ ...song, id })) {
      setMsg('Speichern ging nicht: Der Browser-Speicher ist voll oder gesperrt.')
      return
    }
    markCollecting()
    setText('')
    setSaved((s) => [{ id, title: song.title, linked: !!a.base }, ...s])
    if (a.base) setSkipped((sk) => sk.filter((x) => x !== a.base!.id))
  }

  // Über Lesezeichen oder „Teilen“ hereingekommen: sofort verarbeiten (nur einmal, auch im Strict Mode)
  useEffect(() => {
    if (shared && !handled.current) {
      handled.current = true
      clearSharedText()
      process(shared)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fromClipboard = async () => {
    try {
      const t = await navigator.clipboard.readText()
      if (t.trim()) process(t)
      else setMsg('Die Zwischenablage ist leer. Kopiere zuerst das Akkordblatt.')
    } catch {
      setMsg('Kein Zugriff auf die Zwischenablage. Füge den Text unten ins Feld ein (lange drücken → Einsetzen).')
    }
  }

  const undo = (s: Saved) => {
    custom.remove(s.id)
    setSaved((list) => list.filter((x) => x.id !== s.id))
  }

  const last = saved[0]
  const done = missing.length === 0

  return (
    <main className="page collect">
      <h1>Texte sammeln</h1>
      <p className="muted">
        Ein Song nach dem anderen: Text suchen, Blatt übernehmen, fertig. Freestrummer erkennt den Song, speichert ihn und springt zum nächsten.
      </p>

      {last && (
        <div className="collect-saved" role="status">
          <span>
            ✓ <b>{last.title}</b> gespeichert{last.linked ? ' und mit dem Chart verbunden' : ' (als eigener Song)'}.
          </span>
          <span className="collect-saved-actions">
            <Link to={`/song/${last.id}`}>Ansehen</Link>
            <button className="link" onClick={() => undo(last)}>Rückgängig</button>
          </span>
        </div>
      )}
      {msg && <p className="warn-text" role="alert">{msg}</p>}

      {current ? (
        <section className="collect-card" aria-label="Aktueller Song">
          <p className="collect-progress">
            Noch {queue.length} {queue.length === 1 ? 'Song' : 'Songs'} ohne Text{saved.length > 0 && ` · ${saved.length} geschafft`}
          </p>
          <h2>{current.title}</h2>
          <p className="muted">
            {current.artist}
            {queue[0].reason && <> · <span className="tag">{queue[0].reason}</span></>}
          </p>

          <div className="collect-steps">
            <a className="btn primary big" href={searchUrl(current)} target="freestrummer-suche" rel="noreferrer">
              🔍 1. Text suchen
            </a>
            {canReadClipboard && (
              <button className="btn big" onClick={fromClipboard}>📋 2. Kopiertes übernehmen</button>
            )}
          </div>

          <textarea
            className="source collect-paste"
            rows={4}
            value={text}
            placeholder="… oder hier einfügen (⌘V / Strg+V, am Handy lange drücken → Einsetzen). Gespeichert wird sofort."
            onChange={(e) => setText(e.target.value)}
            onPaste={(e) => {
              const t = e.clipboardData.getData('text')
              if (t.trim()) {
                e.preventDefault()
                process(t)
              }
            }}
          />
          {text.trim() && <button className="btn" onClick={() => process(text)}>Übernehmen</button>}

          <div className="collect-skip">
            <button className="link" onClick={() => setSkipped([...skipped, current.id])}>Überspringen →</button>
            <Link to={`/song/${current.id}`} className="muted">Chart ansehen</Link>
          </div>
        </section>
      ) : (
        <section className="collect-card done">
          <h2>{done ? '🎉 Alles gesammelt!' : 'Für jetzt durch'}</h2>
          <p className="muted">
            {done
              ? 'Zu allen Songs in deiner Auswahl hast du einen Text.'
              : `${skipped.length} ${skipped.length === 1 ? 'Song' : 'Songs'} übersprungen.`}
          </p>
          {skipped.length > 0 && <button className="btn" onClick={() => setSkipped([])}>Übersprungene nochmal</button>}
        </section>
      )}

      <label className="check collect-all">
        <input type="checkbox" checked={allCharts} onChange={(e) => setAllCharts(e.target.checked)} /> Alle Charts ohne Text durchgehen (nicht nur
        meine markierten Songs)
      </label>

      {queue.length > 1 && (
        <details className="collect-next">
          <summary>Danach: {queue.slice(1, 4).map((m) => m.song.title).join(', ')}{queue.length > 4 ? ' …' : ''}</summary>
          <ol>
            {queue.slice(1, 30).map((m) => (
              <li key={m.song.id}>{m.song.title} <span className="muted">· {m.song.artist}</span></li>
            ))}
          </ol>
        </details>
      )}

      <section className="collect-howto">
        <h2>So geht's am schnellsten</h2>
        <div className="howto-grid">
          <div>
            <h3>💻 Am Computer</h3>
            <ol>
              <li>Einmalig: das Lesezeichen „🎸 An Freestrummer“ (unten) in die Lesezeichenleiste ziehen.</li>
              <li>„Text suchen“, Akkordblatt öffnen.</li>
              <li>Aufs Lesezeichen klicken. Fertig, Freestrummer zeigt den nächsten Song.</li>
            </ol>
          </div>
          <div>
            <h3>📱 Am Handy</h3>
            <ol>
              <li>„Text suchen“, Akkordblatt öffnen.</li>
              <li>Alles markieren und kopieren (Android: auch „Teilen → Freestrummer“).</li>
              <li>Zurück zu Freestrummer, „Kopiertes übernehmen“ antippen.</li>
            </ol>
          </div>
        </div>
      </section>

      <Bookmarklet />
      <PrivateNotice compact />
    </main>
  )
}
