import type { Song } from '../../types'

// Alle Dateien in diesem Ordner werden automatisch eingelesen.
// Neuer Song = neue Datei mit `export default song`.
const modules = import.meta.glob<{ default: Song }>('./*.ts', { eager: true })

export const seedSongs: Song[] = Object.entries(modules)
  .filter(([path]) => !path.endsWith('/index.ts'))
  .map(([, mod]) => ({ ...mod.default, source: mod.default.source.replace(/^\n+/, '') }))
