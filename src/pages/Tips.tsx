import { Link } from 'react-router-dom'
import { BEGINNER_GUIDE } from '../lib/tips'
import { ChordDiagram } from '../components/ChordDiagram'
import { useProfile } from '../lib/profile'

const FIRST_CHORDS = ['Em', 'Am', 'C', 'G', 'D']

export function Tips() {
  const { profile } = useProfile()
  return (
    <main className="page tips-page">
      <h1>Tipps für Einsteiger</h1>
      <p className="muted">Alles, was du für die ersten Wochen an der Gitarre brauchst – kurz und praktisch.</p>

      <section className="group">
        <h2 className="group-title">Deine ersten fünf Akkorde</h2>
        <div className="diagrams">
          {FIRST_CHORDS.map((c) => <ChordDiagram key={c} name={c} lefty={profile.leftHanded} />)}
          <span className="diagram-hint muted">Antippen zum Anhören</span>
        </div>
        <p>
          <Link to={`/suche?akkorde=${FIRST_CHORDS.join(',')}&modus=nur`} className="btn primary">Songs mit genau diesen Akkorden</Link>
        </p>
      </section>

      <div className="tips-grid">
        {BEGINNER_GUIDE.map((g) => (
          <section key={g.title} className="tip-card">
            <h2>{g.title}</h2>
            <ul>{g.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        ))}
      </div>

      <p className="muted small-print">
        Auf jeder Songseite findest du außerdem „Tipps für diesen Song“ – passend zu den Griffen, dem Tempo und deinem Profil.
      </p>
    </main>
  )
}
