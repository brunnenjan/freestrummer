import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import type { Difficulty, Song, SongType } from '../types'
import { DIFFICULTIES, DIFFICULTY_LABEL, TYPE_LABEL } from '../types'
import { groupOf, useAllSongs } from '../lib/songs'
import { slugify } from '../lib/storage'
import { SongContent } from '../components/SongContent'
import { ChordDiagram } from '../components/ChordDiagram'
import { chordsInSheet, chordsInTab, isTabLine, isChordLine } from '../lib/parse'

const CHORD_TEMPLATE = `{c: Strophe 1}
[Am]Hier steht der [C]Text, und die [G]Akkorde
stehen in [Am]eckigen Klammern [E]direkt davor.

{soc}
[F]Der Refrain wird [C]hervorgehoben,
[G]wenn er zwischen {soc} und {eoc} [Am]steht.
{eoc}

# Zeilen mit # werden als kleiner Hinweis angezeigt.`

const TAB_TEMPLATE = `[Intro]

   Am                  E
e|-----0-------0-----|-----0-------0-----|
B|-------1-------1---|-------0-------0---|
G|---2-------2-------|---1-------1-------|
D|-------------------|-------------------|
A|-0-----------------|-------------------|
E|-------------------|-0-----------------|`

const empty = (): Song => ({
  id: '',
  title: '',
  artist: '',
  difficulty: 'beginner',
  type: 'chords',
  key: '',
  timeSignature: '',
  notes: '',
  source: '',
})

export function Editor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { all, custom } = useAllSongs()
  const existing = id ? custom.songs.find((s) => s.id === id) : undefined
  // /neu?von=<id>: Kopie eines Bibliothek-Songs, z. B. um den eigenen Text zu einem Akkord-Chart einzufügen
  const [params] = useSearchParams()
  const from = !id ? all.find((s) => s.id === params.get('von')) : undefined
  const [song, setSong] = useState<Song>(() => {
    if (existing) return existing
    if (!from) return empty()
    const { id: _id, chordsOnly: _c, custom: _cu, updatedAt: _u, ...rest } = from
    return { ...rest, id: '', group: groupOf(from), version: 'Mit eigenem Text' }
  })
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  const set = <K extends keyof Song>(k: K, v: Song[K]) => setSong((s) => ({ ...s, [k]: v }))

  const chords = useMemo(
    () => (song.type === 'chords' ? chordsInSheet(song.source) : chordsInTab(song.source)),
    [song.type, song.source],
  )

  if (id && !existing) {
    return (
      <main className="page">
        <h1>Nicht gefunden</h1>
        <p>Nur eigene Songs können bearbeitet werden. <Link to="/">Zur Übersicht</Link></p>
      </main>
    )
  }

  const onSave = () => {
    if (!song.title.trim()) return setError('Bitte einen Titel angeben.')
    if (!song.source.trim()) return setError('Bitte ein Akkordblatt oder einen Tab einfügen.')
    let newId = song.id
    if (!newId) {
      const base = 'eigen-' + slugify(song.title)
      newId = base
      let n = 2
      while (all.some((s) => s.id === newId)) newId = `${base}-${n++}`
    }
    const clean: Song = {
      ...song,
      id: newId,
      title: song.title.trim(),
      artist: song.artist.trim() || 'Unbekannt',
      key: song.key?.trim() || undefined,
      timeSignature: song.timeSignature?.trim() || undefined,
      notes: song.notes?.trim() || undefined,
      capo: song.capo || undefined,
      source: song.source.replace(/\s+$/, ''),
    }
    custom.save(clean)
    navigate(`/song/${newId}`)
  }

  const insertTemplate = () => {
    if (song.source.trim() && !confirm('Aktuellen Text durch die Vorlage ersetzen?')) return
    set('source', song.type === 'chords' ? CHORD_TEMPLATE : TAB_TEMPLATE)
  }

  return (
    <main className="page editor">
      <div className="editor-head">
        <h1>{existing ? 'Tab bearbeiten' : from ? `Eigene Version: ${from.title}` : 'Eigenen Tab anlegen'}</h1>
        {from?.chordsOnly && (
          <p className="info-box">
            ✍️ <b>Text einfügen:</b> Kopiere den Liedtext aus deinem Songbuch oder einer lizenzierten Quelle und setze die Akkorde in eckigen
            Klammern davor, z. B. <code>[G]Text [D]weiter</code> – oder füge ein Blatt im Format „Akkordzeile über Textzeile“ ein, das wird
            automatisch erkannt. Deine Version bleibt nur in diesem Browser und erscheint auf der Songseite als weitere Version.
          </p>
        )}
        <p className="muted">Wird nur in diesem Browser gespeichert. Über „Exportieren“ in der Übersicht kannst du eine Sicherung als JSON herunterladen.</p>
      </div>

      <div className="editor-grid">
        <form className="editor-form" onSubmit={(e) => { e.preventDefault(); onSave() }}>
          <div className="field-row">
            <label className="field grow">
              Titel *
              <input value={song.title} onChange={(e) => set('title', e.target.value)} required />
            </label>
            <label className="field grow">
              Interpret / Komponist
              <input value={song.artist} onChange={(e) => set('artist', e.target.value)} />
            </label>
          </div>

          <div className="field-row">
            <fieldset className="field">
              <legend>Art</legend>
              <div className="seg-control">
                {(['chords', 'tab'] as SongType[]).map((t) => (
                  <button type="button" key={t} className={song.type === t ? 'active' : ''} onClick={() => set('type', t)}>
                    {TYPE_LABEL[t]}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="field">
              <legend>Schwierigkeit</legend>
              <div className="seg-control">
                {DIFFICULTIES.map((d: Difficulty) => (
                  <button type="button" key={d} className={song.difficulty === d ? 'active' : ''} onClick={() => set('difficulty', d)}>
                    {DIFFICULTY_LABEL[d]}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="field-row">
            <label className="field">
              Tonart
              <input value={song.key ?? ''} onChange={(e) => set('key', e.target.value)} placeholder="z. B. Am" size={6} />
            </label>
            <label className="field">
              Takt
              <input value={song.timeSignature ?? ''} onChange={(e) => set('timeSignature', e.target.value)} placeholder="4/4" size={5} />
            </label>
            <label className="field">
              Kapo
              <input type="number" min={0} max={12} value={song.capo ?? 0} onChange={(e) => set('capo', Number(e.target.value))} />
            </label>
          </div>

          <label className="field">
            Hinweise
            <input value={song.notes ?? ''} onChange={(e) => set('notes', e.target.value)} placeholder="Anschlag, Picking-Muster, Tempo …" />
          </label>

          <label className="field">
            <span className="field-label-row">
              {song.type === 'chords' ? 'Akkordblatt (ChordPro-Stil)' : 'Tabulatur (ASCII)'} *
              <button type="button" className="link" onClick={insertTemplate}>Vorlage einfügen</button>
            </span>
            <textarea
              className="source"
              value={song.source}
              onChange={(e) => set('source', e.target.value)}
              onPaste={(e) => {
                const text = e.clipboardData.getData('text')
                const lines = text.split(/\r?\n/)
                const tabLines = lines.filter(isTabLine).length
                const chordLines = lines.filter(isChordLine).length
                if (tabLines >= 3 && song.type !== 'tab') {
                  set('type', 'tab')
                  setInfo('Tab erkannt – Art auf „Fingerstyle“ gestellt.')
                } else if (tabLines < 3 && chordLines >= 2 && song.type !== 'chords') {
                  set('type', 'chords')
                  setInfo('Akkordblatt erkannt – Art auf „Akkorde“ gestellt.')
                } else if (chordLines >= 2) {
                  setInfo('Akkorde über dem Text erkannt – Transponieren und Griffbilder funktionieren automatisch.')
                }
              }}
              spellCheck={false}
              rows={18}
              placeholder={song.type === 'chords' ? '[G]Amazing [C]grace …' : 'e|-0---|\nB|---1-|\n…'}
            />
          </label>

          <details className="help">
            <summary>Formatierung</summary>
            {song.type === 'chords' ? (
              <ul>
                <li><code>[Am]Text</code> – Akkord steht über der folgenden Silbe</li>
                <li><code>{'{c: Strophe 1}'}</code> – Abschnittsüberschrift</li>
                <li><code>{'{soc}'}</code> … <code>{'{eoc}'}</code> – Refrain</li>
                <li><code># Hinweis</code> – Kommentarzeile</li>
                <li>Auch das übliche Format <em>Akkordzeile über Textzeile</em> wird erkannt – einfach einfügen.</li>
              </ul>
            ) : (
              <ul>
                <li>Sechs Zeilen <code>e| B| G| D| A| E|</code>, darin Bundzahlen und <code>-</code></li>
                <li>Zeilen nur mit Akkordnamen erzeugen automatisch Griffbilder</li>
                <li><code>[Teil A]</code> – Abschnittsüberschrift</li>
              </ul>
            )}
          </details>

          {info && <p className="notice" role="status">{info}</p>}
          {error && <p className="error" role="alert">{error}</p>}
          <div className="form-actions">
            <button type="submit" className="btn primary">Speichern</button>
            <Link to={existing ? `/song/${existing.id}` : '/'} className="btn">Abbrechen</Link>
          </div>
        </form>

        <section className="preview" aria-label="Vorschau">
          <h2 className="preview-title">Vorschau</h2>
          <div className="preview-card" style={{ ['--song-font' as string]: '16px' }}>
            <h3>{song.title || 'Ohne Titel'}</h3>
            {song.artist && <p className="song-artist">{song.artist}</p>}
            {chords.length > 0 && (
              <div className="diagrams small">
                {chords.map((c) => <ChordDiagram key={c} name={c} />)}
              </div>
            )}
            {song.source.trim() ? (
              <SongContent song={song} />
            ) : (
              <p className="muted">Hier erscheint die Vorschau, sobald du Text eingibst.</p>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
