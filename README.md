# FreeStrummer

Freie Web-App für Gitarren-Akkordblätter und Fingerstyle-Tabs – sortiert nach Schwierigkeit, mit Auto-Scroll, Transponieren, Griffbildern und einem Editor für eigene Tabs.

Enthalten sind **gemeinfreie Songs** (Traditionals, Volkslieder, Klassik) in **eigenen Arrangements**, eigene Etüden und **Akkord-Charts zu Pop-Songs** – diese nur mit Akkorden, Ablauf, Rhythmus und Kapo, ohne Liedtext, Melodie oder Tab (siehe „Rechtliches“). Eigene Tabs der Nutzer:innen werden nur lokal im Browser (localStorage) gespeichert.

## Starten

```bash
npm install
npm run dev      # Entwicklungsserver auf http://localhost:5173
npm run build    # Produktions-Build nach dist/
```

Am Handy (im selben WLAN): `npm run dev -- --host` starten und die angezeigte „Network“-Adresse (z. B. `http://192.168.x.x:5173`) im Handy-Browser öffnen. Über „Zum Home-Bildschirm“ wird daraus ein App-Symbol.

**So funktioniert die App:** Unten bzw. oben gibt es nur fünf Bereiche – **Songs** (suchen und spielen), **Singen** (Tonart passend zur Stimme), **Einfügen** (eigenes Akkordblatt mit Text), **Listen** (Favoriten, Setlists) und **Mehr** (Empfehlungen, Tipps, Akkord-Lexikon, Stimmgerät, Rechtliches).

## Funktionen

- **Songs (Startseite)**: eine einzige Song-Liste mit Suchfeld (Titel, Interpret, Album), Genre-Chips und Level. Interpret, Album, Art, Akkorde und „Passt zu meiner Stimme“ stecken unter „Mehr Filter“. Alle Filter stehen in der URL (z. B. `/#/?genre=Pop&level=beginner`). Darunter: Weiterspielen, Empfehlungen, Einsteiger-Tipps, Meine Tabs.
- **Interpreten** (`/interpret/<Name>`): Auf der Songseite und in der Liste ist der Interpret anklickbar – die Seite zeigt alle Songs, Genres, Alben und ähnliche Interpreten. Unter jedem Song stehen „Mehr von …“ und „Ähnliche Songs“.
- **Genres**: bewusst nur Grundtypen – Pop, Rock, Folk, Country, Soul & Blues, Gospel, Volkslied, Weihnachten, Klassik.
- **Navigation**: Songs, Für dich, Singen, Listen und „Mehr“ (Tipps, Akkord-Lexikon, Stimmgerät, eigener Tab, Farbschema). Auf dem Handy als Leiste unten.
- **Versionen**: Ein Song kann in mehreren Schwierigkeitsstufen vorliegen (z. B. Amazing Grace als Einsteiger-Akkorde, Fingerstyle-Solo und Jazz-Version). Auf der Songseite lässt sich zwischen den Versionen umschalten.
- **Metronom** in der Songansicht: Start/Stopp (Taste `M`), BPM-Regler, Tap-Tempo, Schläge pro Takt mit betonter Eins, Lautstärke. Startet mit dem Tempo des Songs.
- **Listen** (`/listen`): Favoriten (♥) und eigene Setlists anlegen, Songs hinzufügen, sortieren, entfernen. „Liste spielen“ blättert mit Vor/Zurück durch die Songs.
- **Eigene Tabs**: Editor mit Live-Vorschau, Speicherung im Browser, Export/Import als JSON inklusive Listen (in der Bibliothek unter „Meine Tabs“).
- **Tab-Player**: Fingerstyle-Tabs mit synthetischem Gitarrenklang abspielen – mitlaufender Cursor, Tempo 50–125 %, Zeile wiederholen (Loop), Einzählen, Klick; auf eine Tab-Zeile klicken startet dort (Taste `P`).
- **Für dich** (`/fuer-dich`): Empfehlungen nach Level, bekannten Akkorden und Vorlieben – „Sofort spielbar“, „Nächste Stufe“, „Nur ein neuer Akkord“, „Diese Akkorde lohnen sich“, „Nächste Herausforderung“. Songs lassen sich als „Übe ich“ / „Kann ich“ markieren; gelernte Akkorde werden automatisch übernommen.
- **Akkord-Filter**: Unter „Mehr Filter“ nach Akkorden filtern – „enthält“ oder „nur diese“ (spielbar mit genau diesen Griffen), Ein-Klick-Filter „Meine Akkorde“.
- **Akkord-Lexikon** (`/akkorde`): alle Griffe mit Griffbild, zum Anhören antippen, „kann ich“ markieren, Songs pro Akkord.
- **Pro-Werkzeuge in der Songansicht**: Kapodaster mit Vorschlag für die leichtesten Griffe, Akkorde vereinfachen (`S`), Akkorde im Text antippen zum Anhören, Linkshänder-Griffbilder, Druckansicht / PDF, Tastenkürzel-Hilfe (`?`).
- **Stimmgerät** (`/stimmen`): per Mikrofon mit Cent-Anzeige, Referenztöne, alternative Stimmungen (Drop D, DADGAD, Open G, Halbton tiefer), Kammerton einstellbar.
- **Tonart wählen**: In der Songansicht direkt die Zieltonart aus einer Liste wählen (−6 … +6 Halbtöne) oder mit −/+ bzw. `[`/`]` schrittweise transponieren.
- **Akkorde antippen**: Jeder Akkord im Text öffnet ein kleines Griffbild und erklingt.
- **Schnell-Import** (`/einfuegen` und auf jeder Chart-Songseite „📋 Akkordblatt mit Text einfügen“): Akkordblatt kopieren und einfügen – Titel, Interpret, Kapo, Tonart, Stimmung und Abschnitte (`[Verse 1]` → „Strophe 1“) werden erkannt, Seiten-Kram wird entfernt. Gibt es den Song als Chart, wird die eigene Version damit verbunden (Genre, Album, Stimmumfang werden übernommen und auf Tonart/Kapo umgerechnet) und öffnet sich künftig zuerst. ChordPro- und Textdateien lassen sich auch mehrfach auf einmal importieren. Alles bleibt lokal im Browser.
- **Texte nach und nach sammeln**:
  - „📋 Aus Zwischenablage einfügen“ liest das kopierte Akkordblatt mit einem Tipp ein (der Browser fragt beim ersten Mal nach Erlaubnis; sonst wie gewohnt ins Feld einfügen).
  - **Teilen → FreeStrummer** (Android, wenn die App auf dem Home-Bildschirm liegt): Text aus jeder App direkt an „Einfügen“ schicken (Web Share Target im Manifest, `?title=&text=` wird beim Start abgefangen). Auf dem iPhone gibt es das nicht, dort hilft der Zwischenablage-Knopf.
  - **„Text fehlt noch“** unter „Einfügen“: Akkord-Charts ohne eigenen Text, zuerst „Übe ich“, „Kann ich“, Songs aus Listen, dann zuletzt angesehene; optional alle Charts. „Text einfügen“ öffnet direkt das Einfügefeld auf der Songseite (`?einfuegen=1`).
  - **Behalten**: Beim ersten Speichern bittet die App den Browser um dauerhaften Speicher (`navigator.storage.persist`). Ab drei neuen oder geänderten Songs, oder nach zwei Wochen, erinnert „Meine Songs“ ans Sichern. Ist der Speicher voll, sagt das Einfügen es, statt still zu scheitern.
- **Sammelmodus** (`/sammeln`, Knopf „▶ Sammelmodus“ bei „Text fehlt noch“): ein Song nach dem anderen. „Text suchen“ öffnet eine Websuche („Titel Interpret chords“) in einem wiederverwendeten Tab, das Blatt kommt per Lesezeichen, „Teilen“, Zwischenablage oder Einfügen zurück und wird **sofort gespeichert**, dann folgt der nächste Song. Zuordnung über den Seitentitel (Seitennamen wie „@ Ultimate-Guitar.Com“ werden entfernt) zu einem Song der Warteschlange oder der Bibliothek, sonst zum aktuellen Song; ein fremder Titel wird nie falsch zugeordnet, sondern als eigener Song gespeichert. Rückgängig, Überspringen und „Alle Charts“ sind möglich. Solange der Sammelmodus aktiv ist (3 Stunden), landen Lesezeichen und Teilen dort statt unter „Einfügen“.
- **Import und Export mit Formaterkennung** (`/einfuegen`):
  - **Dateien importieren**: eine Fläche zum Reinziehen oder Auswählen, auch mehrere Dateien. Erkannt werden FreeStrummer-Sicherung, ChordPro (.cho/.pro/.crd), OnSong, OpenSong-XML, OpenLyrics-XML, Songbook-Exporte als JSON (z. B. SongbookPro, Versionszeile davor ist egal), Textdateien und ZIP-Archive mit all dem (eigener ZIP-Leser, entpackt über `DecompressionStream`). Titel/Interpret notfalls aus dem Dateinamen („Interpret - Titel.txt“). Doppelte werden übersprungen, passende Songs mit der Bibliothek verbunden. Ein Bericht zeigt pro Datei, was erkannt wurde. PDF, Guitar Pro, Bilder und Audio werden freundlich abgelehnt.
  - **Alles sichern**: eine Datei mit Songs, Listen, Profil/Stimmlage, „Übe ich“/„Kann ich“ und Einstellungen (alle `saitenblatt.*`-Schlüssel). Am Handy über „Teilen“ (Dateien, iCloud, AirDrop), am Computer als Download. Wiederherstellen = dieselbe Datei importieren.
  - **ChordPro-Dateien**: alle eigenen Songs als ZIP mit `.cho`-Dateien für andere Song-Apps.
  - **Lesezeichen „🎸 An FreeStrummer“** (Computer): markierten Text einer Webseite (oder den größten `<pre>`-Block) per Klick an „Einfügen“ schicken. Nutzt denselben Weg wie „Teilen“ (`?title=&text=`) und zeigt auf die Adresse, unter der die App gerade läuft.
- **Tipps für Einsteiger** (`/tipps`): Griffbilder lesen, erste Akkorde, Wechsel- und Rhythmus-Training, Singen & Spielen. Auf jeder Songseite zusätzlich „Tipps für diesen Song“ (neue und schwere Griffe, Vereinfachen/Kapo, Wechsel-Übung, Start-Tempo).
- **Editor**: erkennt eingefügte Tabs und das übliche Format „Akkordzeile über Textzeile“ automatisch.
- Hell-/Dunkel-Modus, für Handy optimiert, offline nutzbar (Service Worker im Produktions-Build).

## Online (GitHub Pages)

Die App läuft unter **https://brunnenjan.github.io/freestrummer/**. Veröffentlichen mit `npm run deploy` (Tests, Build, Push des Ergebnisses auf den Branch `gh-pages`, siehe `scripts/deploy.sh`). Dank `base: './'` und HashRouter funktionieren alle Pfade auch im Unterordner. Über HTTPS gehen auch Zwischenablage, „Zum Home-Bildschirm“ (offline) und „Teilen → FreeStrummer“.

Logo und Icons neu erzeugen: `python3 scripts/make_logo.py` und `python3 scripts/make_app_icons.py`.

## Tests

```bash
npm test
```

## Neue Songs zur Bibliothek hinzufügen

Jeder Song ist eine eigene Datei in `src/data/songs/`. Alle Dateien dort werden automatisch geladen – es muss nichts registriert werden.

1. Neue Datei anlegen, z. B. `src/data/songs/mein-song.ts`:

   ```ts
   import type { Song } from '../../types'

   const song: Song = {
     id: 'mein-song',                // eindeutig, nur a-z, 0-9 und -
     title: 'Mein Song',
     artist: 'Traditionell (Irland)',
     difficulty: 'beginner',         // 'beginner' | 'intermediate' | 'advanced'
     type: 'chords',                 // 'chords' (Akkordblatt) | 'tab' (Fingerstyle)
     key: 'G',
     timeSignature: '3/4',
     tempo: 90,                      // BPM, Startwert fürs Metronom
     capo: 0,                        // optional
     group: 'mein-song',             // optional: gleiche group = Versionen desselben Songs
     version: 'Einfache Akkorde',    // optional: Name dieser Version
     genre: ['Folk'],               // optional, Werte aus GENRES in src/types.ts
     album: 'Volksweise (Irland)',   // optional: Album bzw. Sammlung/Liederbuch
     year: 1850,                     // optional
     vocalRange: ['D4', 'E5'],       // optional: tiefster/höchster Melodieton in der notierten Tonart
     chordsOnly: false,              // true = Akkord-Chart ohne Text (geschützte Songs)
     notes: 'Anschlag: Bass – Akkord – Akkord',
     source: `{c: Strophe 1}
   [G]Hier steht der [C]Text mit [D]Akkorden.`,
   }

   export default song
   ```

2. `npm run dev` – der Song erscheint sofort in der Bibliothek.

### Stimmumfang (`vocalRange`)

Tiefster und höchster Ton der Gesangsmelodie in wissenschaftlicher Notation (C4 = eingestrichenes c), bezogen auf die notierte Tonart (`key`) – ein Kapo wird automatisch dazugerechnet. Melodien werden wie üblich in Frauen-Lage notiert; Männerstimmen singen sie eine Oktave tiefer, das rechnet die App selbst. Songs ohne `vocalRange` erscheinen nicht unter „Zum Singen“.

### Mehrere Schwierigkeitsstufen eines Songs

Lege pro Version eine eigene Datei an (eigene `id`, eigene `difficulty`) und gib allen dieselbe `group` sowie einen kurzen `version`-Namen. In der Suche erscheinen sie als ein Eintrag mit mehreren Level-Buttons.

### Format für Akkordblätter (`type: 'chords'`)

| Eingabe | Bedeutung |
| --- | --- |
| `[Am]Text` | Akkord steht über der folgenden Silbe |
| `{c: Strophe 1}` | Abschnittsüberschrift |
| `{soc}` … `{eoc}` | Refrain (wird hervorgehoben) |
| `# Hinweis` | kleine Kommentarzeile |

Transponieren und Griffbilder funktionieren automatisch für alle Akkorde in eckigen Klammern.

### Format für Tabs (`type: 'tab'`)

Normale ASCII-Tabulatur mit sechs Zeilen (`e| B| G| D| A| E|`). Zeilen, die nur aus Akkordnamen bestehen (z. B. `   Am      E`), werden farbig hervorgehoben und erzeugen Griffbilder. `[Teil A]` ergibt eine Abschnittsüberschrift.

### Griffbilder ergänzen

Griffe stehen in `src/lib/chords.ts`: offene Griffe in `OPEN`, verschiebbare Barré-Formen in `E_FORM` und `A_FORM`. Fehlt ein Griff, zeigt die App ein „?“.

## Rechtliches zu Inhalten

Bitte nur Songs aufnehmen, deren Melodie **und** Text gemeinfrei sind (in der Regel: Urheber:in seit mehr als 70 Jahren verstorben oder traditionell), und eigene Arrangements schreiben – keine Transkriptionen von Tab-Seiten oder aus Notenausgaben kopieren. Urheberrechtlich geschützte Songs brauchen eine Lizenz. Das gilt auch für „kostenlose“ Tabs auf Tab-Seiten: Das sind meist Abschriften geschützter Songs. Legale Quellen für gemeinfreie Stücke (IMSLP, Mutopia, ClassTab) sind in der Bibliothek verlinkt.

Für **geschützte Pop-Songs** enthält FreeStrummer nur **Akkord-Charts** (`chordsOnly: true`): Abschnitte, Akkordfolgen, Anschlag und Kapo – Akkordfolgen allein sind nicht schutzfähig. Liedtexte, Melodien, Riffs und Tabs dieser Songs dürfen nicht ergänzt werden. Den Text kennt man oder findet ihn in lizenzierten Quellen.

### Eigene Songs: nur privat und lokal

- Eigene, eingefügte und importierte Songs werden ausschließlich im `localStorage` des Browsers gespeichert. Es gibt keine Teilen-, Upload- oder Sync-Funktion und keinen Server.
- Editor, Einfügen und Import zeigen den Hinweis: Urheberrechtlich geschützte Songs (Text, Melodie) nur für den privaten Gebrauch speichern; Weitergeben oder Veröffentlichen ist ohne Lizenz nicht erlaubt.
- Kennzeichnung: „🔒 Privat, nur auf diesem Gerät“ für eigene Songs, „Gemeinfrei“ für mitgelieferte gemeinfreie Songs, „Akkord-Chart“ für Pop-Charts ohne Text.
- „Sichern (JSON)“ ist für die eigene Sicherung oder eigene Geräte gedacht, nicht zum Weitergeben.
- Die Seite „Rechtliches & Über“ (`/ueber`) fasst das zusammen. Keine Rechtsberatung.


> Hinweis: Die App hieß früher „Saitenblatt“. Die Schlüssel im Browser-Speicher (`saitenblatt.*`) bleiben absichtlich so, damit vorhandene eigene Songs, Listen und Einstellungen erhalten bleiben.
