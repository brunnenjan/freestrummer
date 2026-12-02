import type { Song } from '../../types'

const song: Song = {
  id: 'stand-by-me-einfach',
  title: 'Stand by Me',
  artist: 'Ben E. King (Text/Musik: Ben E. King, Jerry Leiber, Mike Stoller)',
  difficulty: 'beginner',
  type: 'chords',
  vocalRange: ['D3', 'E4'],
  chordsOnly: true,
  genre: ['Soul & Blues', 'Pop'],
  album: 'Single',
  year: 1961,
  key: 'G',
  capo: 2,
  timeSignature: '4/4',
  tempo: 110,
  group: 'stand-by-me',
  version: 'Einfache Akkorde',
  notes: 'Mit Kapo im 2. Bund und den offenen Griffen G, Em, C und D klingt es in der Originaltonart A – ganz ohne Barré. Anschlag ↓ ↓ ↑ ↑ ↓ ↑; jeder Akkord bleibt zwei Takte liegen, das gibt Zeit zum Umgreifen.',
  source: `# Kapo 2 · je zwei Takte pro Akkord
# Anschlag: ↓ ↓ ↑ ↑ ↓ ↑

{c: Intro}
[G] [G] [Em] [Em]
[C] [D] [G] [G]

{c: Strophe}
[G] [G] [Em] [Em]
[C] [D] [G] [G]
# 2× spielen

{c: Refrain}
[G] [G] [Em] [Em]
[C] [D] [G] [G]
# 2× spielen

{c: Instrumental / Outro}
[G] [G] [Em] [Em]
[C] [D] [G] [G]
# wiederholen`,
}

export default song
