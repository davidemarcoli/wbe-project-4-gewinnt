# 4 gewinnt

Ein einfaches «4 gewinnt»-Spiel für zwei Spieler, umgesetzt mit reinem HTML, CSS und JavaScript (ohne Frameworks oder Build-Schritt). Entstanden im Rahmen des Moduls WBE an der ZHAW.

## Team

- Davide Marcoli
- Sascha Buthelezi

## Links

- **Spiel (GitHub Pages):** https://davidemarcoli.github.io/wbe-project-4-gewinnt/
- **Repository:** https://github.com/davidemarcoli/wbe-project-4-gewinnt

## Spielregeln

Zwei Spieler (Rot und Gelb) werfen abwechselnd einen Stein in eine der sieben Spalten. Der Stein fällt jeweils auf den untersten freien Platz. Wer zuerst vier eigene Steine waagrecht, senkrecht oder diagonal in eine Reihe bringt, gewinnt. Ist das Feld voll, ohne dass jemand gewonnen hat, endet das Spiel unentschieden.

## Funktionen

- Spielfeld mit 6 Zeilen und 7 Spalten
- Vorschau, wo der nächste Stein landet
- Erkennung von Sieg (inkl. Hervorhebung der Gewinnreihe) und Unentschieden
- Punktestand über mehrere Runden
- «Neues Spiel»-Button; die Startfarbe wechselt jede Runde

## Projektstruktur

| Datei        | Inhalt                                   |
| ------------ | ---------------------------------------- |
| `index.html` | Grundgerüst der Seite                    |
| `style.css`  | Gestaltung von Spielfeld und Steinen     |
| `script.js`  | Spiellogik (Züge, Gewinnprüfung, Punkte) |

## Lokal starten

Repository klonen und `index.html` im Browser öffnen – es wird kein Server benötigt.
