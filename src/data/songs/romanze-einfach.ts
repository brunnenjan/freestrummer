import type { Song } from '../../types'

const song: Song = {
  id: "romanze-einfach",
  title: "Romanze (Spanische Romanze)",
  artist: "Anonym (19. Jh.)",
  difficulty: 'beginner',
  type: 'tab',
  genre: ['Klassik', 'Flamenco & Spanisch'],
  album: 'Romance Anónimo (19. Jh.)',
  group: 'romanze',
  version: "Nur Melodie",
  key: "Em",
  timeSignature: '3/4',
  tempo: 80,
  tuning: 'E A D G H E (Standard)',
  notes: "Vereinfachte Version: nur die Melodie auf der e-Saite, dazu der leere Bass auf Zählzeit 1. Gute Übung für Lagenwechsel.",
  source: `
[Melodie auf der e-Saite, Bass nur auf Zählzeit 1]

   Em      Em      Em      Em
e|-7-7-7-|-7-5-3-|-3-2-0-|-0-3-7-|
B|-------|-------|-------|-------|
G|-------|-------|-------|-------|
D|-------|-------|-------|-------|
A|-------|-------|-------|-------|
E|-0-----|-0-----|-0-----|-0-----|

   Em         Em        Am      Am
e|-12-12-12-|-12-10-8-|-8-7-5-|-5-7-8-|
B|----------|---------|-------|-------|
G|----------|---------|-------|-------|
D|----------|---------|-------|-------|
A|----------|---------|-0-----|-0-----|
E|-0--------|-0-------|-------|-------|

   B7      Em       Em      Em
e|-7-8-7-|-10-8-7-|-7-5-3-|-3-2-0-|
B|-------|--------|-------|-------|
G|-------|--------|-------|-------|
D|-------|--------|-------|-------|
A|-------|--------|-------|-------|
E|-------|-0------|-0-----|-0-----|

   B7      B7      Em      Em
e|-2-2-2-|-5-3-2-|-0-0-0-|-0-----|
B|-------|-------|-------|-0-----|
G|-------|-------|-------|-0-----|
D|-------|-------|-------|-------|
A|-2-----|-2-----|-------|-------|
E|-------|-------|-0-----|-0-----|
`,
}

export default song
