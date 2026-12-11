# Vier gewinnt

Ein «Vier gewinnt»-Spiel für zwei Spieler, implementiert mit HTML, CSS und JavaScript (React mit SJDON). Miniprojekt im Modul WBE an der ZHAW.

![Screenshot](docs/screenshot.png)

## Team

- Davide Marcoli
- Sascha Buthelezi

## Links

- **Spiel:** https://4-gewinnt.davidemarcoli.dev (Direct URL: https://davidemarcoli.github.io/wbe-project-4-gewinnt/)
- **Repository:** https://github.com/davidemarcoli/wbe-project-4-gewinnt

## Spielregeln

Zwei Spieler (Rot und Blau) werfen abwechselnd einen Stein in eine der sieben Spalten. Der Stein fällt jeweils auf den untersten freien Platz dieser Spalte. Wer zuerst vier eigene Steine waagrecht, senkrecht oder diagonal in eine Reihe bringt, gewinnt. Ist das Feld voll, ohne dass jemand gewonnen hat, endet das Spiel unentschieden.

## Funktionen

- Spielfeld mit 6 Zeilen und 7 Spalten, Klick auf ein Feld wirft den Stein in diese Spalte
- Anzeige, wer am Zug ist
- Gewinnerkennung (inkl. Hervorhebung der Gewinnreihe) und Unentschieden; danach werden weitere Züge blockiert
- **Rückgängig:** beliebig viele Züge zurücknehmen, bis das Spielfeld wieder leer ist
- **Speichern / Laden:** Spielstand (inkl. Verlauf) im LocalStorage des Browsers
- **Neues Spiel:** Spielfeld leeren

## Umsetzung

- **Zustand:** `state = { board, next }`, wobei `board` ein Array aus 6 Zeilen mit je 7 Strings ist (`''`, `'r'` oder `'b'`).
- **Unveränderliche Daten:** Jeder Zug erzeugt mit `setInList` und `setInObj` einen neuen Zustand, statt den alten zu verändern. Die früheren Zustände liegen in `stateSeq`, Undo holt einfach den letzten davon zurück.
- **Komponenten:** `App` (Container mit Zustand und Event-Handlern), `Board`, `Field`, `Status` und `Controls`. Sie sind in SJDON geschrieben und werden mit `sjdon()` in React-Elemente umgewandelt.
- **State Hooks:** Zustand und Verlauf werden mit `useState` in der `App`-Komponente verwaltet, nicht in globalen Variablen.
- **Gewinnerkennung:** `connect4Winner(player, board)` prüft, ob ein Spieler vier Steine in einer Linie hat.
- Es gibt keinen Build-Schritt: React und SJDON stammen aus der Demo-Vorlage des Moduls (`js/lib/`).

## Projektstruktur

| Datei               | Inhalt                                             |
| ------------------- | -------------------------------------------------- |
| `index.html`        | Struktur der Seite, lädt React und die App         |
| `style.css`         | Styling vom Spielfeld und den Spielsteinen         |
| `js/app.js`         | `App`-Komponente: Zustand, Undo, Event-Handler     |
| `js/components.js`  | Komponenten `Board`, `Field`, `Status`, `Controls` |
| `js/state.js`       | Spielzustand, `setInList`, `setInObj`, Spielzug    |
| `js/winner.js`      | Gewinnerkennung (`connect4Winner`)                 |
| `js/storage.js`     | Speichern und Laden im LocalStorage                |
| `js/lib/`           | React-Bundle und SJDON-Hilfsfunktionen             |

## Lokal starten

Da die Scripts als ES-Module geladen werden, muss die Seite über HTTP geöffnet werden, z. B. mit `npx http-server` im Projektordner, und dann http://localhost:8080 im Browser öffnen.
