import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Difficulty, SongType } from '../types'
import { DIFFICULTIES, DIFFICULTY_LABEL, TYPE_LABEL } from '../types'
import { useAllSongs } from '../lib/songs'
import { useProfile, useStats } from '../lib/profile'
import { FAVORITES_ID, useLists } from '../lib/lists'
import { recommend, type Rec } from '../lib/recommend'
import { COMMON_CHORDS, STARTER_CHORDS } from '../lib/chords'
import { ChordDiagram } from '../components/ChordDiagram'
import { DifficultyBadge } from '../components/DifficultyBadge'
import { fitSong, fmtSemis, keyAfter, voiceRange } from '../lib/voice'

const LEVEL_TEXT: Record<Difficulty, string> = {
  beginner: 'Ich lerne gerade die ersten Griffe und einfache Anschläge.',
  intermediate: 'Offene Akkorde sitzen, Barré und Zupfmuster kommen dazu.',
  advanced: 'Barré, Lagenspiel und Fingerstyle-Stücke sind kein Problem.',
}

export function ForYou() {
  const { profile, setProfile } = useProfile()
  const [editing, setEditing] = useState(false)
  if (!profile.onboarded || editing) {
    return <Setup onDone={() => { setProfile({ onboarded: true }); setEditing(false) }} />
  }
  return <Recommendations onEdit={() => setEditing(true)} />
}

function Setup({ onDone }: { onDone: () => void }) {
  const { profile, setProfile, toggleChord } = useProfile()

  return (
    <main className="page foryou">
      <h1>Was passt zu dir?</h1>
      <p className="muted">Drei kurze Angaben, dann schlägt Freestrummer dir passende Stücke vor. Du kannst sie jederzeit ändern.</p>

      <section className="setup-step">
        <h2><span className="step">1</span> Dein Level</h2>
        <div className="level-cards">
          {DIFFICULTIES.map((d) => (
            <button
              key={d}
              className={'level-card' + (profile.level === d ? ' active' : '')}
              onClick={() => setProfile({ level: d })}
              aria-pressed={profile.level === d}
            >
              <DifficultyBadge level={d} />
              <span>{LEVEL_TEXT[d]}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="setup-step">
        <h2><span className="step">2</span> Was spielst du gern?</h2>
        <div className="chips">
          {(['chords', 'tab'] as SongType[]).map((t) => {
            const on = profile.types.includes(t)
            return (
              <button
                key={t}
                className={'chip' + (on ? ' active' : '')}
                aria-pressed={on}
                onClick={() => {
                  const next = on ? profile.types.filter((x) => x !== t) : [...profile.types, t]
                  if (next.length) setProfile({ types: next })
                }}
              >
                {t === 'chords' ? 'Akkorde & Gesang' : 'Fingerstyle & Solo'}
              </button>
            )
          })}
        </div>
      </section>

      <section className="setup-step">
        <h2><span className="step">3</span> Welche Akkorde kannst du?</h2>
        <p className="muted">
          Tippe an, was du sicher greifen kannst ({profile.knownChords.length} ausgewählt). Ein Klick auf das Griffbild spielt ihn ab.{' '}
          <button className="link" onClick={() => setProfile({ knownChords: STARTER_CHORDS[profile.level] })}>
            Typisch für {DIFFICULTY_LABEL[profile.level]} übernehmen
          </button>
        </p>
        <div className="chord-picker">
          {COMMON_CHORDS.map((c) => {
            const on = profile.knownChords.includes(c)
            return (
              <div key={c} className={'pick' + (on ? ' active' : '')}>
                <ChordDiagram name={c} lefty={profile.leftHanded} />
                <button className={'chip' + (on ? ' active' : '')} onClick={() => toggleChord(c)} aria-pressed={on}>
                  {on ? '✓ kann ich' : 'kann ich'}
                </button>
              </div>
            )
          })}
        </div>
      </section>

      <div className="form-actions">
        <button className="btn primary" onClick={onDone}>Empfehlungen anzeigen</button>
      </div>
    </main>
  )
}

function RecRow({ rec }: { rec: Rec }) {
  const s = rec.song
  return (
    <li>
      <Link to={`/song/${s.id}`} className="song-row rec-row">
        <span className="song-main">
          <span className="song-title">{s.title}</span>
          <span className="song-artist">{s.artist}{s.version && <> · <em>{s.version}</em></>}</span>
          <span className="rec-reasons">{rec.reasons.join(' · ')}</span>
        </span>
        <span className="song-meta">
          <span className={'tag tag-' + s.type}>{TYPE_LABEL[s.type]}</span>
          <DifficultyBadge level={s.difficulty} compact />
        </span>
      </Link>
    </li>
  )
}

function Section({ title, hint, recs, limit = 5 }: { title: string; hint: string; recs: Rec[]; limit?: number }) {
  const [all, setAll] = useState(false)
  if (!recs.length) return null
  const shown = all ? recs : recs.slice(0, limit)
  return (
    <section className="group rec-section">
      <h2 className="group-title">{title} <span className="count">{recs.length}</span></h2>
      <p className="muted rec-hint">{hint}</p>
      <ul className="song-list">{shown.map((r) => <RecRow key={r.song.id} rec={r} />)}</ul>
      {recs.length > limit && (
        <button className="link more" onClick={() => setAll((v) => !v)}>{all ? 'Weniger zeigen' : `Alle ${recs.length} zeigen`}</button>
      )}
    </section>
  )
}

function Recommendations({ onEdit }: { onEdit: () => void }) {
  const { all } = useAllSongs()
  const { profile, toggleChord } = useProfile()
  const { stats } = useStats()
  const { lists } = useLists()
  const favs = lists.find((l) => l.id === FAVORITES_ID)?.songIds ?? []
  const recs = useMemo(() => recommend(all, profile, stats, favs), [all, profile, stats, favs])
  const mastered = Object.values(stats.status).filter((s) => s === 'mastered').length
  const learning = Object.values(stats.status).filter((s) => s === 'learning').length

  return (
    <main className="page foryou">
      <div className="list-head">
        <div>
          <h1>Für dich</h1>
          <p className="muted profile-line">
            <DifficultyBadge level={profile.level} /> · {profile.knownChords.length} Akkorde · {learning} in Arbeit · {mastered} gelernt
          </p>
        </div>
        <button className="btn" onClick={onEdit}>Profil bearbeiten</button>
      </div>

      <Section title="Sofort spielbar" hint="Du kennst alle Akkorde und das Level passt." recs={recs.playNow} />
      <Section title="Nächste Stufe" hint="Schwierigere Versionen von Songs, die du übst, kannst oder magst." recs={recs.nextLevel} />
      <Section title="Nur ein neuer Akkord" hint="Ein Griff mehr – und der Song gehört dir." recs={recs.oneNewChord} />

      {recs.unlockChords.length > 0 && (
        <section className="group rec-section">
          <h2 className="group-title">Diese Akkorde lohnen sich</h2>
          <p className="muted rec-hint">So viele neue Songs schaltest du mit jeweils einem Griff frei.</p>
          <div className="unlock-grid">
            {recs.unlockChords.map(({ chord, songs }) => (
              <div key={chord} className="unlock-card">
                <ChordDiagram name={chord} lefty={profile.leftHanded} />
                <div>
                  <strong>+{songs.length} {songs.length === 1 ? 'Song' : 'Songs'}</strong>
                  <p className="muted">{songs.slice(0, 3).map((s) => s.title).join(', ')}{songs.length > 3 ? ' …' : ''}</p>
                  <button className="chip" onClick={() => toggleChord(chord)}>✓ kann ich jetzt</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <SingSection />

      <Section title="Nächste Herausforderung" hint="Eine Stufe über deinem Level, aber machbar." recs={recs.challenge} />
      <Section title="Das könnte dir auch gefallen" hint="Vom selben Interpreten wie deine Favoriten und Übungsstücke." recs={recs.similar} />

      {!recs.playNow.length && !recs.oneNewChord.length && !recs.challenge.length && (
        <p className="empty">
          Gerade keine passenden Vorschläge. Füge im <button className="link" onClick={onEdit}>Profil</button> Akkorde hinzu oder schau ins{' '}
          <Link to="/akkorde">Akkord-Lexikon</Link>.
        </p>
      )}
      <p className="muted small-print">
        Tipp: Markiere Songs auf der Songseite mit „Übe ich“ oder „Kann ich“ – die Vorschläge passen sich an, und gelernte Akkorde werden automatisch übernommen.
      </p>
    </main>
  )
}

function SingSection() {
  const { all } = useAllSongs()
  const { profile } = useProfile()
  const range = voiceRange(profile)
  const rows = useMemo(() => {
    if (!range) return []
    return all
      .filter((s) => s.type === 'chords' && s.difficulty !== 'advanced')
      .map((song) => ({ song, fit: fitSong(song, range) }))
      .filter((r): r is { song: typeof r.song; fit: NonNullable<typeof r.fit> } => !!r.fit?.fits)
      .sort((a, b) => Math.abs(a.fit.transpose) - Math.abs(b.fit.transpose))
      .slice(0, 5)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, range?.[0], range?.[1]])
  return (
    <section className="group rec-section">
      <h2 className="group-title">Für deine Stimme</h2>
      {range ? (
        <>
          <p className="muted rec-hint">Diese Songs liegen gut in deiner Stimme – der Link öffnet sie gleich in der passenden Tonart.</p>
          <ul className="song-list">
            {rows.map(({ song, fit }) => (
              <li key={song.id}>
                <Link to={`/song/${song.id}${fit.transpose ? `?ton=${fit.transpose}` : ''}`} className="song-row rec-row">
                  <span className="song-main">
                    <span className="song-title">{song.title}</span>
                    <span className="song-artist">{song.artist}</span>
                  </span>
                  <span className="song-meta">
                    <span className={'fit-badge ' + (fit.transpose ? 'ok' : 'perfect')}>
                      {fit.transpose ? `${keyAfter(song, fit.transpose)} (${fmtSemis(fit.transpose)})` : 'Original'}
                    </span>
                    <DifficultyBadge level={song.difficulty} compact />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/singen" className="link more">Alle Songs zum Singen →</Link>
        </>
      ) : (
        <p className="muted rec-hint">
          Leg im Bereich <Link to="/singen">Zum Singen</Link> deine Stimmlage fest – dann zeigt Freestrummer dir Songs in der passenden Tonart.
        </p>
      )}
    </section>
  )
}
