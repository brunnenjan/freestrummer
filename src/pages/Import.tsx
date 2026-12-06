import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PasteImport } from '../components/PasteImport'
import { BackupReminder, MissingTexts, StorageLine } from '../components/Keep'
import { Bookmarklet, DropImport, ExportButtons } from '../components/Transfer'
import { clearSharedText, peekSharedText } from '../lib/keep'

export function Import() {
  const [shared] = useState(peekSharedText)
  useEffect(() => clearSharedText(), [])

  return (
    <main className="page import-page">
      <h1>Song einfügen</h1>
      <p className="muted">
        Akkordblatt kopieren, hier einfügen, speichern, fertig. Titel, Interpret, Kapo, Tonart und Abschnitte werden erkannt. Gibt es den Song schon
        als Akkord-Chart, wird deine Version damit verbunden.
      </p>

      {shared && <p className="notice" role="status">📲 Übernommen. Prüf kurz die Vorschau und speichere.</p>}
      <PasteImport autoFocus={!shared} initialText={shared} />

      <DropImport />

      <BackupReminder />
      <MissingTexts />

      <section className="transfer">
        <h2>Sichern und auf andere Geräte bringen</h2>
        <p className="muted">
          „Alles sichern“ packt deine Songs, Listen, Stimmlage und deinen Fortschritt in eine Datei. Am Handy öffnet sich dabei „Teilen“, so
          kannst du sie in iCloud/Dateien ablegen oder per AirDrop schicken. Auf dem anderen Gerät die Datei oben bei „Dateien importieren“
          auswählen, fertig. „ChordPro-Dateien“ ist für andere Song-Apps (z. B. OnSong, SongbookPro).
        </p>
        <ExportButtons />
      </section>

      <Bookmarklet />

      <section className="import-share">
        <h2>Vom Handy teilen</h2>
        <p className="muted">
          Leg Freestrummer auf den Home-Bildschirm (im Browser-Menü „Zum Startbildschirm hinzufügen“). Danach kannst du auf Android in jeder App
          markierten Text über <b>Teilen → Freestrummer</b> direkt hierher schicken. Auf dem iPhone kopierst du den Text und tippst oben auf „Aus
          Zwischenablage einfügen“.
        </p>
      </section>

      <StorageLine />
      <p className="muted">
        Lieber selbst schreiben? <Link to="/neu">Song von Hand anlegen</Link>
      </p>
    </main>
  )
}
