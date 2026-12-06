import { useEffect, useRef, useState } from 'react'
import { HashRouter, Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Songs } from './pages/Songs'
import { Artist } from './pages/Artist'
import { ListDetail, Lists } from './pages/Lists'
import { ForYou } from './pages/ForYou'
import { Sing } from './pages/Sing'
import { Tips } from './pages/Tips'
import { Collect } from './pages/Collect'
import { Import } from './pages/Import'
import { About } from './pages/About'
import { ChordLibrary } from './pages/ChordLibrary'
import { Tuner } from './pages/Tuner'
import { SongPage } from './pages/SongPage'
import { Editor } from './pages/Editor'
import { Logo } from './components/Logo'
import { useLocalSetting } from './lib/storage'

type Theme = 'system' | 'light' | 'dark'

function ThemeToggle() {
  const [theme, setTheme] = useLocalSetting<Theme>('theme', 'system')
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'system') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', theme)
  }, [theme])
  const next: Record<Theme, Theme> = { system: 'light', light: 'dark', dark: 'system' }
  const label: Record<Theme, string> = { system: '◐ Auto', light: '☀ Hell', dark: '☾ Dunkel' }
  return (
    <button className="btn ghost theme-toggle" onClick={() => setTheme(next[theme])} title="Farbschema wechseln">
      {label[theme]}
    </button>
  )
}

const NAV: { to: string; label: string; short?: string; icon: string }[] = [
  { to: '/', label: 'Songs', icon: '♫' },
  { to: '/singen', label: 'Singen', icon: '🎤' },
  { to: '/einfuegen', label: 'Einfügen', icon: '＋' },
  { to: '/listen', label: 'Listen', icon: '♥' },
]

const MORE = [
  { to: '/fuer-dich', label: '★ Songs für mein Level' },
  { to: '/tipps', label: '🌱 Tipps für Einsteiger' },
  { to: '/akkorde', label: '🎼 Akkord-Lexikon' },
  { to: '/stimmen', label: '🎚 Stimmgerät' },
  { to: '/neu', label: '✎ Song von Hand schreiben' },
  { to: '/ueber', label: 'ⓘ Rechtliches & Über' },
]

/** „Mehr“: selten genutzte Bereiche und Farbschema – oben als Dropdown, auf dem Handy als Blatt von unten */
function MoreMenu({ tab }: { tab?: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const active = MORE.some((m) => pathname.startsWith(m.to))
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    window.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('mousedown', close)
      window.removeEventListener('keydown', key)
    }
  }, [open])
  return (
    <div className={'more-menu' + (tab ? ' in-tabbar' : '')} ref={ref}>
      <button className={'more-btn' + (active || open ? ' active' : '')} onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-haspopup="menu">
        {tab ? <><span className="tab-icon" aria-hidden>☰</span><span>Mehr</span></> : 'Mehr ▾'}
      </button>
      {open && (
        <div className="more-pop" role="menu">
          {MORE.map((m) => (
            <NavLink key={m.to} to={m.to} role="menuitem">{m.label}</NavLink>
          ))}
          <div className="more-theme"><span>Farbschema</span><ThemeToggle /></div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <header className="site-header">
        <Link to="/" className="brand">
          <Logo />
        </Link>
        <HeaderSearch />
        <nav className="main-nav" aria-label="Hauptmenü">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'}>{n.label}</NavLink>
          ))}
          <MoreMenu />
        </nav>
      </header>
      <nav className="tabbar" aria-label="Hauptmenü">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.to === '/'}>
            <span className="tab-icon" aria-hidden>{n.icon}</span>
            <span>{n.short ?? n.label}</span>
          </NavLink>
        ))}
        <MoreMenu tab />
      </nav>
      <Routes>
        <Route path="/" element={<Songs />} />
        <Route path="/interpret/:name" element={<Artist />} />
        <Route path="/song/:id" element={<SongPage />} />
        <Route path="/suche" element={<Songs />} />
        <Route path="/fuer-dich" element={<ForYou />} />
        <Route path="/singen" element={<Sing />} />
        <Route path="/tipps" element={<Tips />} />
        <Route path="/einfuegen" element={<Import />} />
        <Route path="/sammeln" element={<Collect />} />
        <Route path="/ueber" element={<About />} />
        <Route path="/akkorde" element={<ChordLibrary />} />
        <Route path="/stimmen" element={<Tuner />} />
        <Route path="/listen" element={<Lists />} />
        <Route path="/listen/:id" element={<ListDetail />} />
        <Route path="/neu" element={<NewEditor />} />
        <Route path="/bearbeiten/:id" element={<EditorWithKey />} />
        <Route path="*" element={<Songs />} />
      </Routes>
      <footer className="site-footer">
        FreeStrummer · gemeinfreie Songs in eigenen Arrangements und Akkord-Charts · eigene Songs bleiben lokal in deinem Browser ·{' '}
        <Link to="/ueber">Rechtliches &amp; Über</Link>
      </footer>
    </HashRouter>
  )
}

function NewEditor() {
  const { search } = useLocation()
  return <Editor key={'new' + search} />
}

function EditorWithKey() {
  const { id } = useParams()
  return <Editor key={id} />
}

function HeaderSearch() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const { pathname } = useLocation()
  if (pathname === '/' || pathname === '/suche') return <span className="header-spacer" />
  return (
    <form
      className="header-search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        navigate(q.trim() ? `/?q=${encodeURIComponent(q.trim())}` : '/')
        setQ('')
      }}
    >
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Song oder Interpret …" aria-label="Song oder Interpret suchen" />
    </form>
  )
}

/** Beim Seitenwechsel nach oben springen */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}
