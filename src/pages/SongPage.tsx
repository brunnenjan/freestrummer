import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useAllSongs, versionsOf } from '../lib/songs'
import { useLists } from '../lib/lists'
import { Metronome } from '../components/Metronome'
import { ListMenu } from '../components/ListMenu'
import { useAutoScroll } from '../lib/useAutoScroll'
import { useLocalSetting } from '../lib/storage'
import { chordsInSheet, chordsInTab } from '../lib/parse'
import { transposeKey } from '../lib/chords'
import { SongContent } from '../components/SongContent'
import { ChordDiagram } from '../components/ChordDiagram'
import { DifficultyBadge } from '../components/DifficultyBadge'
import { DIFFICULTY_LABEL, TYPE_LABEL } from '../types'

export function SongPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { all, custom } = useAllSongs()
  const song = all.find((s) => s.id === id)
  const [params] = useSearchParams()
  const listId = params.get('liste')
  const { lists } = useLists()
  const activeList = listId ? lists.find((l) => l.id === listId) : undefined
  const listIds = activeList ? activeList.songIds.filter((sid) => all.some((s) => s.id === sid)) : []
  const listPos = song ? listIds.indexOf(song.id) : -1
  const listQuery = activeList ? `?liste=${activeList.id}` : ''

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
  const versions = versionsOf(all, song)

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
        <Metronome defaultBpm={song.tempo} timeSignature={song.timeSignature} />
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
        <ListMenu songId={song.id} />
        {song.custom && (
          <div className="tb-group tb-end">
            <Link to={`/bearbeiten/${song.id}`} className="btn">Bearbeiten</Link>
            <button className="btn danger" onClick={onDelete}>Löschen</button>
          </div>
        )}
      </div>

      {activeList && listPos >= 0 && (
        <nav className="list-nav" aria-label="Liste">
          {listPos > 0 ? (
            <Link className="btn" to={`/song/${listIds[listPos - 1]}${listQuery}`}>← Vorheriger</Link>
          ) : <span />}
          <Link to={`/listen/${activeList.id}`} className="list-nav-name">
            {activeList.name} · {listPos + 1}/{listIds.length}
          </Link>
          {listPos < listIds.length - 1 ? (
            <Link className="btn" to={`/song/${listIds[listPos + 1]}${listQuery}`}>Nächster →</Link>
          ) : <span />}
        </nav>
      )}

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
          {song.tempo && <span className="fact">Tempo <b>{song.tempo} BPM</b></span>}
          {song.capo ? <span className="fact">Kapodaster <b>{song.capo}. Bund</b></span> : null}
          {song.tuning && <span className="fact">Stimmung <b>{song.tuning}</b></span>}
        </div>
        {versions.length > 1 && (
          <div className="versions" aria-label="Versionen">
            <span className="tb-label">{versions.length} Versionen:</span>
            {versions.map((v) => (
              <Link
                key={v.id}
                to={`/song/${v.id}${listQuery}`}
                className={'version-pill' + (v.id === song.id ? ' current' : '')}
                aria-current={v.id === song.id ? 'page' : undefined}
              >
                <DifficultyBadge level={v.difficulty} compact />
                <span>{DIFFICULTY_LABEL[v.difficulty]}</span>
                <span className="muted">· {v.version ?? TYPE_LABEL[v.type]}</span>
              </Link>
            ))}
          </div>
        )}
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
        {activeList && listPos >= 0 && listPos < listIds.length - 1 ? (
          <p>
            Ende · Weiter in „{activeList.name}“:{' '}
            <Link to={`/song/${listIds[listPos + 1]}${listQuery}`}>
              {all.find((s) => s.id === listIds[listPos + 1])?.title} →
            </Link>
          </p>
        ) : (
          <p>Ende · <Link to="/">Weitere Songs</Link></p>
        )}
      </footer>
    </main>
  )
}
