# Redesign qnt.one: weg vom KI-Look

Maßstab: [pbakaus/impeccable](https://github.com/pbakaus/impeccable) (Craft-Floor, Font-Sperrliste, Detektor).
Gesetzt von Anton: monochrom, nur Schwarz und Weiß. Keine Falzmarken. Alles klein geschrieben. Code so knapp wie möglich.

## Phase 1: drei Vorschläge

- [x] Drei Richtungen gebaut, gemessen, unabhängig durchgesehen
- [x] Anton wählt den Briefbogen auf Schwarz

## Phase 2: Briefbogen eingebaut

- [x] `src/globals.css`: Jost statt Instrument Serif und Satoshi; `text-transform: lowercase` am `body`; `.reveal` samt Keyframes und `--color-text-muted` entfallen
- [x] `src/layout.astro`: Absenderblock (Zeichen, Name, Beruf) und Slot; eine Schrift vorladen
- [x] `src/pages/index.astro`: Anschriftfeld als Mail-Link mit `data-obfuscation`, Überschrift, Text
- [x] `src/pages/404.astro`: gleiches Feld mit "Back to home", Überschrift, Text
- [x] `src/instrument-serif.woff2` und `src/satoshi-variable.woff2` gelöscht, `src/jost-variable.woff2` neu
- [x] `public/og.png` neu, 1200 × 630, im neuen Bild und klein geschrieben
- [x] `pnpm build` läuft durch; `prettier --check` auf den vier Quelldateien sauber
- [x] Gebaute Seite gegen den Vorschlag: 16 von 16 Vergleichen pixelgleich
- [x] Mail-Adresse im Link verschlüsselt, zur Laufzeit wiederhergestellt; nichts verschiebt sich, solange der Link leer ist
- [x] Detektor auf dem gebauten HTML: 0 Treffer, statisch und gerendert
- [x] `proposals/` in den Papierkorb verschoben (`~/.Trash/qnt-one-proposals-2026-12-21`)
- [ ] Anton: ansehen, committen, deployen

## Review

### Was sich geändert hat

| | Vorher | Nachher |
|---|---|---|
| Quelltext der vier Dateien | 9,2 KB | 7,3 KB |
| `class`-Attribute im Markup | 17 | 0 |
| Schriftdateien | 2, zusammen 44,2 KB | 1, 26,6 KB |
| Ausgeliefertes HTML je Seite | 21,3 KB | 12,7 KB |
| Davon CSS | 13,2 KB | 6,2 KB |
| Detektor von impeccable | 4 Treffer | 0 Treffer |

Die Gestaltung steht jetzt einmal in `globals.css` statt als Utility-Ketten doppelt in beiden Seiten. Tailwind bleibt als Abhängigkeit und liefert den Reset und die beiden Farb-Tokens; Utility-Klassen benutzt die Seite nicht mehr.

### Wie "1:1" geprüft wurde

Vorschlag (mit Kleinschreibung) und gebaute Seite je bei acht Größen gerendert, 320 × 568 bis 1920 × 1080, beide Seiten. Vergleich Pixel für Pixel mit Toleranz 0: 16 von 16 Paaren identisch.

### Kleinschreibung

Eine Zeile am `body`. Sie gilt für alles, was die Seite rendert, auch für den Hinweis ohne JavaScript und für künftige Seiten. Der Quelltext behält die normale Schreibung, damit Screenreader und Suchmaschinen Eigennamen richtig bekommen.

Nicht angefasst: Tab-Titel, Meta-Beschreibung und strukturierte Daten. Die stehen nicht auf der Seite, sondern in Tab, Suchergebnis und Link-Vorschau. Offen, ob Anton sie auch klein will.

### Bewusst weggelassen

Was der Vorschlag hatte und die Seite nicht braucht, um gleich auszusehen: eigener Reset (kommt von Tailwind), `min-height` am Bogen, `font-synthesis`, die Kurve der Farbüberblendung, eigene Auswahlfarben für das Feld.

### Nebenbefund, nicht geändert

`src/layout.astro` schreibt die Mail-Adresse im Klartext in die strukturierten Daten (`email` im JSON-LD). Die Verschleierung am Link schützt deshalb nicht vor Adress-Sammlern. Das war schon vor dem Redesign so.

### Nicht geprüft

- Firefox und echtes Safari. Gerendert wurde in Chromium (Vivaldi, headless); der Vorschlag einmal in WebKit über Quick Look.
- Die CSP aus `public/_headers`. Sie greift erst beim Hoster. Die Seite lädt nichts von außen und hat keine Inline-Handler.
