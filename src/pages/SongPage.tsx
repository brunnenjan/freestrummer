import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAllSongs } from '../lib/songs'
import { useAutoScroll } from '../lib/useAutoScroll'
import { useLocalSetting } from '../lib/storage'
import { chordsInSheet, chordsInTab } from '../lib/parse'
import { transposeKey } from '../lib/chords'
import { SongContent } from '../components/SongContent'
import { ChordDiagram } from '../components/ChordDiagram'
import { DifficultyBadge } from '../components/DifficultyBadge'
import { TYPE_LABEL } from '../types'

export function SongPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { all, custom } = useAllSongs()
  const song = all.find((s) => s.id === id)

  const [speed, setSpeed] = useLocalSetting('scrollSpeed', 3)
  const [fontSize, setFontSize] = useLocalSetting('fontSize', 17)
  const [showChords, setShowChords] = useLocalSetting('showDiagrams', true)
  const [transpose, setTranspose] = useState(0)
  const { playing, setPlaying, toggle } = useAutoScroll(speed)

  useEffect(() => {
    setTranspose(0)
    setPlaying(false)
    window.scrollTo({ top: 0 })
  }, [id, setPlaying])

  useEffect(() => {
    if (song) document.title = `${song.title} – Saitenblatt`
    return () => {
      document.title = 'Saitenblatt'
    }
  }, [song])

  // Tastatur: Leertaste = Play/Pause, +/- = Tempo
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('input, textarea, select, [contenteditable="true"]')) return
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault()
        if (el instanceof HTMLButtonElement) el.blur()
        toggle()
      } else if (e.key === '+' || e.key === '=') {
        setSpeed((s) => Math.min(10, s + 1))
      } else if (e.key === '-' || e.key === '_') {
        setSpeed((s) => Math.max(1, s - 1))
      } else if (e.key === 'Escape') {
        setPlaying(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle, setSpeed, setPlaying])

  const chords = useMemo(() => {
    if (!song) return []
    return song.type === 'chords' ? chordsInSheet(song.source, transpose) : chordsInTab(song.source)
  }, [song, transpose])

  if (!song) {
    return (
      <main className="page">
        <h1>Song nicht gefunden</h1>
        <p><Link to="/">Zurück zur Übersicht</Link></p>
      </main>
    )
  }

  const onDelete = () => {
    if (confirm(`„${song.title}“ wirklich aus deinen Tabs löschen?`)) {
      custom.remove(song.id)
      navigate('/')
    }
  }

  const semis = ((transpose % 12) + 12) % 12

  return (
    <main className="page song-page" style={{ ['--song-font' as string]: `${fontSize}px` }}>
      <div className="toolbar" role="toolbar" aria-label="Song-Steuerung">
        <Link to="/" className="btn icon" aria-label="Zurück zur Übersicht" title="Zurück">←</Link>
        <div className="tb-group">
          <button
            className={'btn play' + (playing ? ' active' : '')}
            onClick={(e) => { e.currentTarget.blur(); toggle() }}
            aria-pressed={playing}
            title="Auto-Scroll (Leertaste)"
          >
            {playing ? '❚❚ Pause' : '▶ Scroll'}
          </button>
          <label className="speed" title="Scroll-Tempo (+/−)">
            <span className="sr-only">Tempo</span>
            <input
              type="range"
              min={1}
              max={10}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            />
            <span className="speed-val">{speed}</span>
          </label>
        </div>
        <div className="tb-group">
          <span className="tb-label">Schrift</span>
          <button className="btn icon" onClick={() => setFontSize((f) => Math.max(12, f - 1))} aria-label="Schrift kleiner">A−</button>
          <button className="btn icon" onClick={() => setFontSize((f) => Math.min(30, f + 1))} aria-label="Schrift größer">A+</button>
        </div>
        {song.type === 'chords' && (
          <div className="tb-group">
            <span className="tb-label">Transponieren</span>
            <button className="btn icon" onClick={() => setTranspose((t) => t - 1)} aria-label="Halbton tiefer">−</button>
            <button className="btn transpose-val" onClick={() => setTranspose(0)} title="Zurücksetzen">
              {semis === 0 ? '0' : transpose > 0 ? `+${transpose}` : transpose}
            </button>
            <button className="btn icon" onClick={() => setTranspose((t) => t + 1)} aria-label="Halbton höher">+</button>
          </div>
        )}
        {chords.length > 0 && (
          <button
            className={'btn' + (showChords ? ' active' : '')}
            onClick={() => setShowChords((v) => !v)}
            aria-pressed={showChords}
          >
            Griffe
          </button>
        )}
        {song.custom && (
          <div className="tb-group tb-end">
            <Link to={`/bearbeiten/${song.id}`} className="btn">Bearbeiten</Link>
            <button className="btn danger" onClick={onDelete}>Löschen</button>
          </div>
        )}
      </div>

      <header className="song-header">
        <h1>{song.title}</h1>
        <p className="song-artist">{song.artist}</p>
        <div className="song-facts">
          <DifficultyBadge level={song.difficulty} />
          <span className={'tag tag-' + song.type}>{TYPE_LABEL[song.type]}</span>
          {song.key && (
            <span className="fact">
              Tonart <b>{song.type === 'chords' ? transposeKey(song.key, transpose) : song.key}</b>
            </span>
          )}
          {song.timeSignature && <span className="fact">Takt <b>{song.timeSignature}</b></span>}
          {song.capo ? <span className="fact">Kapodaster <b>{song.capo}. Bund</b></span> : null}
          {song.tuning && <span className="fact">Stimmung <b>{song.tuning}</b></span>}
        </div>
        {song.notes && <p className="song-notes">{song.notes}</p>}
      </header>

      {showChords && chords.length > 0 && (
        <section className="diagrams" aria-label="Griffbilder">
          {chords.map((c) => (
            <ChordDiagram key={c} name={c} />
          ))}
        </section>
      )}

      <article className="song-body">
        <SongContent song={song} transpose={transpose} />
      </article>

      <footer className="song-end">
        <p>Ende · <Link to="/">Weitere Songs</Link></p>
      </footer>
    </main>
  )
}
