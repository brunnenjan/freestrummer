import { describe, expect, it } from 'vitest'
import type { Song } from '../types'
import { detectFiles, detectText } from '../lib/formats'
import { planImport, toChordPro, chordProZip } from '../lib/transfer'
import { unzip, zip } from '../lib/zip'
import { parsePastedSheet } from '../lib/importSheet'

// Alle Beispieltexte sind erfunden
const enc = (s: string) => new TextEncoder().encode(s)

const CHORDPRO = `{title: Probelied}
{artist: Testband}
{key: G}
{c: Strophe}
[G]Erfundene [D]Zeile eins
[Em]Erfundene [C]Zeile zwei
`

const ONSONG = `Probelied
Artist: Testband
Key: G
Capo: 2

Verse 1:
G          D
Erste erfundene Zeile
Chorus:
Em         C
Zweite erfundene Zeile
`

const OPENSONG = `<?xml version="1.0" encoding="UTF-8"?>
<song><title>Probelied</title><author>Testband</author><key>G</key><capo print="false">3</capo>
<lyrics>[V1]
.G        D
 Erfundene Zeile eins
[C]
.Em       C
 Erfundene Zeile zwei</lyrics></song>`

const OPENLYRICS = `<?xml version="1.0" encoding="UTF-8"?>
<song xmlns="http://openlyrics.info/namespace/2009/song" version="0.9">
<properties><titles><title>Probelied</title></titles><authors><author>Testband</author></authors></properties>
<lyrics><verse name="v1"><lines><chord name="G"/>Erfundene <chord name="D"/>Zeile eins<br/><chord name="Em"/>Zeile zwei</lines></verse></lyrics></song>`

describe('Formaterkennung', () => {
  it('erkennt ChordPro', () => {
    const [d] = detectText('probe.cho', CHORDPRO)
    expect(d.format).toBe('chordpro')
    if ('sheet' in d) expect(d.sheet).toMatchObject({ title: 'Probelied', artist: 'Testband', key: 'G' })
  })
  it('erkennt OnSong mit Titel, Interpret, Kapo und Abschnitten', () => {
    const [d] = detectText('probe.onsong', ONSONG)
    expect(d.format).toBe('onsong')
    if ('sheet' in d) {
      expect(d.sheet).toMatchObject({ title: 'Probelied', artist: 'Testband', capo: 2 })
      expect(d.sheet.source).toContain('{c: Strophe 1}')
      expect(d.sheet.source).toContain('{c: Refrain}')
    }
  })
  it('erkennt OpenSong-XML', () => {
    const [d] = detectText('probe.xml', OPENSONG)
    expect(d.format).toBe('opensong')
    if ('sheet' in d) {
      expect(d.sheet).toMatchObject({ title: 'Probelied', artist: 'Testband', capo: 3 })
      expect(d.sheet.chordLines).toBe(2)
    }
  })
  it('erkennt OpenLyrics-XML mit Akkorden im Text', () => {
    const [d] = detectText('probe.xml', OPENLYRICS)
    expect(d.format).toBe('openlyrics')
    if ('sheet' in d) expect(d.sheet.source).toContain('[G]Erfundene [D]Zeile eins')
  })
  it('erkennt fremde Songbook-JSON mit Versionszeile', () => {
    const json = '1.0\n' + JSON.stringify({ songs: [{ name: 'Probelied', author: 'Testband', content: CHORDPRO }] })
    const [d] = detectText('dataFile.txt', json)
    expect(d.format).toBe('songbook-json')
  })
  it('erkennt eine Freestrummer-Sicherung samt Einstellungen', () => {
    const song = { id: 'eigen-x', title: 'X', artist: 'Y', source: '[G]x', difficulty: 'beginner', type: 'chords', custom: true }
    const [d] = detectText('backup.json', JSON.stringify({ app: 'freestrummer', songs: [song], lists: [], settings: { 'saitenblatt.profile.v1': '{}' } }))
    expect(d.format).toBe('freestrummer')
  })
  it('nimmt Titel und Interpret aus dem Dateinamen', () => {
    const [d] = detectText('Testband - Probelied.txt', 'G      D\nErfundene Zeile')
    if ('sheet' in d) expect(d.sheet).toMatchObject({ title: 'Probelied', artist: 'Testband' })
  })
  it('lehnt PDF und Guitar Pro freundlich ab', async () => {
    const r = await detectFiles([
      { name: 'a.pdf', bytes: enc('%PDF-1.4') },
      { name: 'b.gp5', bytes: enc('xx') },
    ])
    expect(r.map((x) => x.format)).toEqual(['unsupported', 'unsupported'])
  })
})

describe('ZIP', () => {
  it('packt und entpackt (auch mit Umlauten)', async () => {
    const z = zip([{ name: 'ä.cho', text: CHORDPRO }, { name: 'b.txt', text: 'G D\nZeile' }])
    const entries = await unzip(z)
    expect(entries.map((e) => e.name)).toEqual(['ä.cho', 'b.txt'])
    expect(new TextDecoder().decode(entries[0].data)).toBe(CHORDPRO)
  })
  it('erkennt Dateien in einem ZIP', async () => {
    const z = zip([{ name: 'probe.cho', text: CHORDPRO }, { name: 'probe.xml', text: OPENSONG }])
    const r = await detectFiles([{ name: 'export.zip', bytes: z }])
    expect(r.map((x) => x.format)).toEqual(['chordpro', 'opensong'])
  })
  it('entpackt komprimierte Einträge (deflate)', async () => {
    const raw = enc(CHORDPRO)
    const stream = new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))
    const deflated = new Uint8Array(await new Response(stream).arrayBuffer())
    // ZIP von Hand mit Methode 8 bauen: gespeichertes ZIP nehmen und Daten + Methode tauschen
    const stored = zip([{ name: 'a.cho', text: '' }])
    const v = new DataView(stored.buffer)
    const head = stored.slice(0, 30 + 5)
    const hv = new DataView(head.buffer)
    hv.setUint16(8, 8, true)
    hv.setUint32(18, deflated.length, true)
    hv.setUint32(22, raw.length, true)
    const cdStart = v.getUint32(stored.length - 22 + 16, true)
    const cd = stored.slice(cdStart, stored.length - 22)
    const cv = new DataView(cd.buffer)
    cv.setUint16(10, 8, true)
    cv.setUint32(20, deflated.length, true)
    cv.setUint32(24, raw.length, true)
    const end = stored.slice(stored.length - 22)
    new DataView(end.buffer).setUint32(16, head.length + deflated.length, true)
    const all = new Uint8Array([...head, ...deflated, ...cd, ...end])
    const [e] = await unzip(all)
    expect(new TextDecoder().decode(e.data)).toBe(CHORDPRO)
  })
})

describe('Export und Import', () => {
  const song: Song = {
    id: 'eigen-probelied',
    title: 'Probelied',
    artist: 'Testband',
    difficulty: 'beginner',
    type: 'chords',
    key: 'G',
    capo: 2,
    source: parsePastedSheet(ONSONG).source,
    custom: true,
  }

  it('ChordPro-Export lässt sich wieder einlesen, ohne Inhalt zu verlieren', () => {
    const cho = toChordPro(song)
    expect(cho).toContain('{title: Probelied}')
    expect(cho).toContain('{capo: 2}')
    const back = parsePastedSheet(cho)
    expect(back).toMatchObject({ title: 'Probelied', artist: 'Testband', capo: 2, chordLines: 2 })
  })

  it('ChordPro-ZIP enthält eine Datei pro Song', async () => {
    const entries = await unzip(chordProZip([song, { ...song, id: 'b' }]))
    expect(entries.map((e) => e.name)).toEqual(['testband-probelied.cho', 'testband-probelied-2.cho'])
  })

  it('überspringt Doppelte und verbindet mit der Bibliothek', () => {
    const lib: Song = { id: 'probelied', title: 'Probelied', artist: 'Testband', difficulty: 'beginner', type: 'chords', source: '', chordsOnly: true }
    const d = detectText('probe.onsong', ONSONG)
    const first = planImport(d, [lib])
    expect(first.songs).toHaveLength(1)
    expect(first.songs[0].group).toBe('probelied')
    expect(first.lines[0].text).toContain('mit Bibliothek verbunden')
    const again = planImport(d, [lib, ...first.songs])
    expect(again.songs).toHaveLength(0)
    expect(again.lines[0].ok).toBe(false)
  })
})
