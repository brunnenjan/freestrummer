import { useEffect, useState } from 'react'
import { HashRouter, Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Search } from './pages/Search'
import { ListDetail, Lists } from './pages/Lists'
import { ForYou } from './pages/ForYou'
import { Sing } from './pages/Sing'
import { Tips } from './pages/Tips'
import { ChordLibrary } from './pages/ChordLibrary'
import { Tuner } from './pages/Tuner'
import { Library } from './pages/Library'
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

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <header className="site-header">
        <Link to="/" className="brand">
          <Logo />
          <span>Saitenblatt</span>
        </Link>
        <HeaderSearch />
        <nav>
          <NavLink to="/" end>Bibliothek</NavLink>
          <NavLink to="/fuer-dich">Für dich</NavLink>
          <NavLink to="/suche">Suche</NavLink>
          <NavLink to="/singen">Singen</NavLink>
          <NavLink to="/akkorde">Akkorde</NavLink>
          <NavLink to="/listen">Listen</NavLink>
          <NavLink to="/stimmen">Stimmen</NavLink>
          <NavLink to="/tipps">Tipps</NavLink>
          <NavLink to="/neu" className="nav-new">+ Tab</NavLink>
          <ThemeToggle />
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Library />} />
        <Route path="/song/:id" element={<SongPage />} />
        <Route path="/suche" element={<Search />} />
        <Route path="/fuer-dich" element={<ForYou />} />
        <Route path="/singen" element={<Sing />} />
        <Route path="/tipps" element={<Tips />} />
        <Route path="/akkorde" element={<ChordLibrary />} />
        <Route path="/stimmen" element={<Tuner />} />
        <Route path="/listen" element={<Lists />} />
        <Route path="/listen/:id" element={<ListDetail />} />
        <Route path="/neu" element={<NewEditor />} />
        <Route path="/bearbeiten/:id" element={<EditorWithKey />} />
        <Route path="*" element={<Library />} />
      </Routes>
      <footer className="site-footer">
        Saitenblatt · gemeinfreie Songs, eigene Arrangements und Akkord-Charts · eigene Tabs bleiben lokal in deinem Browser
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
  return (
    <form
      className="header-search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        navigate(q.trim() ? `/suche?q=${encodeURIComponent(q.trim())}` : '/suche')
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
