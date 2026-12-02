import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FAVORITES_ID, useLists } from '../lib/lists'

/** Herz-Button + Menü "Zu Liste hinzufügen" */
export function ListMenu({ songId }: { songId: string }) {
  const { lists, toggleSong, create } = useLists()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  const fav = lists.find((l) => l.id === FAVORITES_ID)
  const isFav = !!fav?.songIds.includes(songId)
  const inLists = lists.filter((l) => l.id !== FAVORITES_ID && l.songIds.includes(songId)).length

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  return (
    <div className="tb-group list-menu" ref={ref}>
      <button
        className={'btn icon fav' + (isFav ? ' active' : '')}
        onClick={() => toggleSong(FAVORITES_ID, songId)}
        aria-pressed={isFav}
        title={isFav ? 'Aus Favoriten entfernen' : 'Zu Favoriten'}
      >
        {isFav ? '♥' : '♡'}
      </button>
      <button className={'btn' + (inLists ? ' active' : '')} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        + Liste{inLists ? ` (${inLists})` : ''}
      </button>
      {open && (
        <div className="popover" role="menu">
          <p className="popover-title">Zu Liste hinzufügen</p>
          {lists
            .filter((l) => l.id !== FAVORITES_ID)
            .map((l) => (
              <label key={l.id} className="check-row">
                <input type="checkbox" checked={l.songIds.includes(songId)} onChange={() => toggleSong(l.id, songId)} />
                {l.name}
              </label>
            ))}
          <form
            className="new-list compact"
            onSubmit={(e) => {
              e.preventDefault()
              if (!name.trim()) return
              create(name, [songId])
              setName('')
            }}
          >
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Neue Liste …" aria-label="Neue Liste" />
            <button className="btn" type="submit" disabled={!name.trim()}>+</button>
          </form>
          <Link to="/listen" className="link" onClick={() => setOpen(false)}>Alle Listen verwalten</Link>
        </div>
      )}
    </div>
  )
}
