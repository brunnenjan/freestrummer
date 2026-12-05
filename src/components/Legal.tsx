import { Link } from 'react-router-dom'
import type { Song } from '../types'

/** Freundlicher Hinweis zu eigenen und importierten Songs */
export function PrivateNotice({ compact }: { compact?: boolean }) {
  return (
    <p className={'private-notice' + (compact ? ' compact' : '')}>
      <span aria-hidden>🔒</span>{' '}
      <span>
        Eigene und importierte Songs werden nur lokal in deinem Browser gespeichert und nicht geteilt oder hochgeladen. Urheberrechtlich
        geschützte Songs (Text, Melodie) darfst du hier nur für deinen privaten Gebrauch speichern. Weitergeben oder veröffentlichen ist ohne
        Lizenz nicht erlaubt. <Link to="/ueber">Mehr dazu</Link>
      </span>
    </p>
  )
}

/** Herkunft eines Songs als kleines Badge: privat, gemeinfrei oder Akkord-Chart */
export function SourceBadge({ song }: { song: Song }) {
  if (song.custom) {
    return <span className="tag tag-private" title="Eigener Song: nur in diesem Browser gespeichert, wird nicht geteilt">🔒 Privat, nur auf diesem Gerät</span>
  }
  if (song.chordsOnly) {
    return <span className="tag tag-chartonly" title="Nur Akkorde, Ablauf und Rhythmus, ohne Liedtext">Akkord-Chart</span>
  }
  return <span className="tag tag-pd" title="Gemeinfreier Song in eigenem Arrangement">Gemeinfrei</span>
}
