import { Link } from 'react-router-dom'
import type { SongGroup } from '../lib/songs'
import { artistName, artistPath } from '../lib/songs'
import { DIFFICULTY_LABEL, TYPE_LABEL } from '../types'
import { DifficultyBadge } from './DifficultyBadge'

/**
 * Eine Zeile pro Song: Titel öffnet die leichteste Version, Interpret führt zur Interpreten-Seite,
 * rechts die Versionen als Level-Knöpfe.
 */
export function SongGroupRow({ group, hideArtist, status }: { group: SongGroup; hideArtist?: boolean; status?: (id: string) => string | undefined }) {
  const first = group.versions[0]
  const st = group.versions.map((v) => status?.(v.id)).find(Boolean)
  return (
    <li className="group-row">
      <div className="group-main">
        <Link to={`/song/${first.id}`} className="group-title-link">
          {group.title}
          {st && <span className={'status-dot ' + st} title={st === 'mastered' ? 'Kann ich' : 'Übe ich'} />}
        </Link>
        <span className="group-sub">
          {!hideArtist && (
            <Link to={artistPath(group.artist)} className="artist-link">{artistName(group.artist)}</Link>
          )}
          {first.genre?.[0] && <span>{first.genre[0]}</span>}
          {first.chordsOnly && <span>Akkord-Chart</span>}
          {first.custom && <span className="tag tag-own">Eigener</span>}
        </span>
      </div>
      <div className="group-versions">
        {group.versions.map((v) => (
          <Link
            key={v.id}
            to={`/song/${v.id}`}
            className="version-pill"
            title={`${v.version ?? TYPE_LABEL[v.type]} · ${DIFFICULTY_LABEL[v.difficulty]}`}
          >
            <DifficultyBadge level={v.difficulty} compact />
            <span>{group.versions.length > 1 ? v.version ?? TYPE_LABEL[v.type] : DIFFICULTY_LABEL[v.difficulty]}</span>
          </Link>
        ))}
      </div>
    </li>
  )
}
