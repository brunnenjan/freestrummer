# Saitenblatt

Freie Web-App für Gitarren-Akkordblätter und Fingerstyle-Tabs – sortiert nach Schwierigkeit, mit Auto-Scroll, Transponieren, Griffbildern und einem Editor für eigene Tabs.

Enthalten sind ausschließlich **gemeinfreie Songs** (Traditionals, Volkslieder, Klassik) in **eigenen Arrangements** sowie eigene Etüden. Eigene Tabs der Nutzer:innen werden nur lokal im Browser (localStorage) gespeichert.

## Starten

```bash
npm install
npm run dev      # Entwicklungsserver auf http://localhost:5173
npm run build    # Produktions-Build nach dist/
```

## Funktionen

- **Bibliothek**: gruppiert nach Einsteiger / Fortgeschritten / Profi, Filter nach Schwierigkeit und Art (Akkorde / Fingerstyle), Volltextsuche, Sortierung nach Titel.
- **Songansicht**: feste Werkzeugleiste mit Auto-Scroll (Leertaste = Play/Pause, `+`/`-` = Tempo, `Esc` = Stopp; hält am Ende an), Schriftgröße, Transponieren (bei Akkordblättern) und Griffbildern aller verwendeten Akkorde.
- **Eigene Tabs**: Editor mit Live-Vorschau, Speicherung im Browser, Export/Import als JSON (in der Bibliothek unter „Meine Tabs“).
- Hell-/Dunkel-Modus (automatisch oder manuell), für Handy optimiert.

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
     capo: 0,                        // optional
     notes: 'Anschlag: Bass – Akkord – Akkord',
     source: `{c: Strophe 1}
   [G]Hier steht der [C]Text mit [D]Akkorden.`,
   }

   export default song
   ```

2. `npm run dev` – der Song erscheint sofort in der Bibliothek.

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

Bitte nur Songs aufnehmen, deren Melodie **und** Text gemeinfrei sind (in der Regel: Urheber:in seit mehr als 70 Jahren verstorben oder traditionell), und eigene Arrangements schreiben – keine Transkriptionen von Tab-Seiten oder aus Notenausgaben kopieren. Urheberrechtlich geschützte Songs brauchen eine Lizenz.
