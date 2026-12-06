import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAllSongs } from '../lib/songs'
import { useStats } from '../lib/profile'
import { useLists } from '../lib/lists'
import { exportEverything } from '../lib/transfer'
import { backupStatus, KEEP_EVENT, missingTexts, useStorageInfo } from '../lib/keep'

function useBackupTick() {
  const [, setTick] = useState(0)
  useEffect(() => {
    const on = () => setTick((t) => t + 1)
    window.addEventListener(KEEP_EVENT, on)
    return () => window.removeEventListener(KEEP_EVENT, on)
  }, [])
}

/** Erinnert ans Sichern, wenn seit der letzten Sicherung einiges dazugekommen ist */
export function BackupReminder() {
  useBackupTick()
  const { custom } = useAllSongs()
  const { lists } = useLists()
  const { changed, due, since } = backupStatus(custom.songs)
  if (!due) return null
  return (
    <div className="backup-reminder" role="status">
      <span>
        💾 {changed} {changed === 1 ? 'Song ist' : 'Songs sind'} {since ? 'seit deiner letzten Sicherung neu oder geändert' : 'noch nicht gesichert'}.
      </span>
      <button className="btn small primary" onClick={() => exportEverything(custom.songs, lists)}>Jetzt sichern</button>
    </div>
  )
}

/** Eine Zeile: wie viel gespeichert ist und ob der Browser die Daten dauerhaft behält */
export function StorageLine() {
  const { custom } = useAllSongs()
  const info = useStorageInfo()
  const n = custom.songs.length
  return (
    <p className="muted storage-line">
      Auf diesem Gerät: {n} {n === 1 ? 'eigener Song' : 'eigene Songs'} · ca. {Math.max(1, info.usedKB)} KB
      {info.persisted === true && <> · ✓ dauerhaft gespeichert</>}
      {info.persisted === false && n > 0 && <> · Der Browser kann die Daten bei Platzmangel löschen, sichere sie deshalb ab und zu.</>}
    </p>
  )
}

/** Songs, bei denen dir noch der Text fehlt, als Abhak-Liste */
export function MissingTexts({ limit = 8 }: { limit?: number }) {
  const { all } = useAllSongs()
  const { stats } = useStats()
  const { lists } = useLists()
  const [showAll, setShowAll] = useState(false)
  const [more, setMore] = useState(false)
  const items = missingTexts(all, stats, lists, showAll)
  const shown = more ? items : items.slice(0, limit)

  return (
    <section className="missing-texts">
      <div className="missing-head">
        <h2>Text fehlt noch {items.length > 0 && <span className="count">{items.length}</span>}</h2>
        {items.length > 0 && <Link to="/sammeln" className="btn primary">▶ Sammelmodus</Link>}
      </div>
      <p className="muted">
        {showAll
          ? 'Alle Akkord-Charts, zu denen du noch keinen Text eingefügt hast.'
          : 'Songs, die du übst, kannst, in einer Liste hast oder zuletzt angesehen hast, aber noch ohne Text.'}
      </p>
      {shown.length > 0 ? (
        <ul className="missing-list">
          {shown.map(({ song, reason }) => (
            <li key={song.id}>
              <Link to={`/song/${song.id}`} className="missing-title">
                <b>{song.title}</b> <span className="muted">{song.artist}</span>
              </Link>
              {reason && <span className="tag">{reason}</span>}
              <Link to={`/song/${song.id}?einfuegen=1`} className="btn small">Text einfügen</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">
          {showAll ? 'Zu allen Charts hast du einen Text. Stark!' : 'Nichts offen. Markiere Songs mit „Übe ich“ oder lege sie in eine Liste, dann erscheinen sie hier.'}
        </p>
      )}
      <div className="missing-actions">
        {items.length > limit && (
          <button className="link" onClick={() => setMore(!more)}>{more ? 'Weniger zeigen' : `Alle ${items.length} zeigen`}</button>
        )}
        <label className="check">
          <input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} /> Alle Charts ohne Text zeigen
        </label>
      </div>
    </section>
  )
}
