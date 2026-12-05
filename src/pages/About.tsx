import { Link } from 'react-router-dom'

export function About() {
  return (
    <main className="page about-page">
      <h1>Rechtliches &amp; Über</h1>
      <p className="muted">Freestrummer ist eine kostenlose Gitarren-App ohne Anmeldung, ohne Werbung und ohne Server für deine Daten.</p>

      <section className="tip-card">
        <h2>Songs in der App</h2>
        <ul>
          <li>
            <b>Gemeinfrei:</b> Volkslieder, Traditionals, Spirituals und Klassik, deren Urheber:innen seit mehr als 70 Jahren verstorben
            sind. Die Arrangements, Akkorde und Tabs dazu sind eigene Bearbeitungen.
          </li>
          <li>
            <b>Akkord-Charts:</b> Zu bekannten Pop- und Rock-Songs gibt es nur Ablauf, Akkordfolge, Anschlag und Kapo, ohne Liedtext,
            Melodie oder Tab.
          </li>
        </ul>
      </section>

      <section className="tip-card">
        <h2>Deine eigenen Songs</h2>
        <ul>
          <li>Eigene, eingefügte und importierte Songs werden nur lokal in deinem Browser gespeichert. Sie werden nicht hochgeladen und nicht geteilt.</li>
          <li>Urheberrechtlich geschützte Songs (Text, Melodie) darfst du hier nur für deinen privaten Gebrauch speichern. Weitergeben oder veröffentlichen ist ohne Lizenz nicht erlaubt.</li>
          <li>„Sichern (JSON)“ ist für deine eigene Sicherung oder deine anderen Geräte gedacht, nicht zum Weitergeben.</li>
          <li>Wenn du den Browser-Speicher löschst, sind deine Songs weg. Sichere sie deshalb ab und zu.</li>
        </ul>
      </section>

      <section className="tip-card">
        <h2>Kennzeichnung</h2>
        <p className="about-badges">
          <span className="tag tag-pd">Gemeinfrei</span> gemeinfreier Song in eigenem Arrangement ·{' '}
          <span className="tag tag-chartonly">Akkord-Chart</span> nur Akkorde, ohne Text ·{' '}
          <span className="tag tag-private">🔒 Privat, nur auf diesem Gerät</span> dein eigener Song
        </p>
      </section>

      <section className="tip-card">
        <h2>Freie Quellen für weitere Stücke</h2>
        <ul>
          <li><a href="https://imslp.org/wiki/Category:For_guitar" target="_blank" rel="noreferrer">IMSLP</a>: gemeinfreie Noten, große Gitarren-Sammlung</li>
          <li><a href="https://www.mutopiaproject.org/cgibin/make-table.cgi?Instrument=Guitar" target="_blank" rel="noreferrer">Mutopia Project</a>: freie, neu gesetzte Noten für Gitarre</li>
          <li><a href="https://www.classtab.org/" target="_blank" rel="noreferrer">ClassTab</a>: kostenlose Tabs klassischer Gitarrenstücke</li>
          <li><a href="https://www.traditionalmusic.co.uk/" target="_blank" rel="noreferrer">Traditional Music Library</a>: Texte und Akkorde von Volksliedern</li>
        </ul>
      </section>

      <p className="muted small-print">
        Diese Hinweise sind keine Rechtsberatung. Im Zweifel frag bei einer Fachanwältin oder einem Fachanwalt für Urheberrecht nach.{' '}
        <Link to="/">Zurück zu den Songs</Link>
      </p>
    </main>
  )
}
