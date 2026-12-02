import { useEffect } from 'react'
import { HashRouter, Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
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
      <header className="site-header">
        <Link to="/" className="brand">
          <Logo />
          <span>Saitenblatt</span>
        </Link>
        <nav>
          <NavLink to="/" end>Bibliothek</NavLink>
          <NavLink to="/neu">Neuer Tab</NavLink>
          <ThemeToggle />
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Library />} />
        <Route path="/song/:id" element={<SongPage />} />
        <Route path="/neu" element={<Editor key="new" />} />
        <Route path="/bearbeiten/:id" element={<EditorWithKey />} />
        <Route path="*" element={<Library />} />
      </Routes>
      <footer className="site-footer">
        Saitenblatt · nur gemeinfreie Songs und eigene Arrangements · eigene Tabs bleiben lokal in deinem Browser
      </footer>
    </HashRouter>
  )
}

function EditorWithKey() {
  const { id } = useParams()
  return <Editor key={id} />
}
