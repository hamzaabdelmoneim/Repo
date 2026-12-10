# Etsy-Shop: digitale Vorlagen

Zwei unabhängige Produktlinien. Tipp: auf Etsy als getrennte Shop-Abschnitte anlegen (oder später als zwei eigene Shops).

**Linie A: Baby & Gender Reveal**

| Ordner | Inhalt |
|---|---|
| `01-baby-zeitung/` | Baby-Zeitung zur Schwangerschaftsverkündung: Editor (im Browser öffnen), Vorschauen, Etsy-Listing |
| `03-gender-reveal-ratekarten/` | Gender Reveal: Ratekarten (4× A6) + Abstimmungs-Schild „Team Junge oder Team Mädchen?“ |
| `06-gender-reveal-spiele-deko/` | Gender Reveal: Ammenmärchen-Spiel, Fotobox-Schilder, Tischschilder |
| `shared/gr-motive.js` | Gemeinsame Motive für alle Gender-Reveal-Vorlagen (Ballons, Teddybär, Mond & Sterne, Wolke & Herzen, Wildblumen) |
| `04-gender-reveal-party-set/` | Gender Reveal: Einladung (Druck + WhatsApp/Story), Willkommensschild, Cupcake-Topper, Wimpelkette, Rubbelkarten |

**Linie B: Islamische Kalligrafie**

| Ordner | Inhalt |
|---|---|
| `05-islamische-wandkunst/` | `premium-editor.html`: Querformat-Leinwand mit Gold-Relief auf Putz, Ton-in-Ton-Relief, Gold auf Schwarz, Schwarz minimal. Nimmt echte Kalligrafie-Dateien (PNG/SVG) und veredelt sie automatisch. `wandkunst-editor.html`: einfache Poster (Bogen/Kreis) |
| `02-arabisches-namensposter/` | Personalisiertes Namensposter in arabischer Kalligrafie |
| `07-kdp-ramadan-malbuch/` | Amazon-KDP-Taschenbuch „Mein Ramadan-Malbuch“: 30 Tagesbilder + Bonus, druckfertige PDFs in `ausgabe/`, Listing in `kdp-listing.md`. Neu erzeugen: `node tools/render-kdp-ramadan.js` (braucht zusätzlich `pip install fonttools uharfbuzz pypdf`) |
| `08-kdp-ramadan-tagebuch/` | Amazon-KDP-Taschenbuch „Mein Ramadan-Tagebuch“ (6–10 Jahre): 30 Tagesseiten, Kalender, Rückblicke, Rätsel, Urkunde. Druckfertige PDFs in `ausgabe/`, Listing in `kdp-listing.md`. Neu erzeugen: `node tools/render-kdp-tagebuch.js` (nutzt Zeichnungen und Schriften aus `07-kdp-ramadan-malbuch/`) |

**Werkzeuge**

| Ordner | Inhalt |
|---|---|
| `tools/` | Skripte, die aus einer `auftrag.json` fertige PDFs erzeugen |
| `bestellungen/` | ein Ordner pro Etsy-Bestellung |
| `recherche/` | Ergebnisse des Recherche-Agenten |
| `marketing/ramadan-malbuch/` | Reels (MP4), Karussell-Bilder und Posting-Plan fürs Ramadan-Malbuch. Neu erzeugen: `node tools/render-malbuch-marketing.js [--live]` |
| `.claude/agents/` | Agenten `designer`, `marketing` und `recherche` für Claude Code |

## Agenten benutzen
Claude Code in diesem Ordner starten und z. B. schreiben:
- „Designer: neue Bestellung 1234: Namensposter für Amira, Farbe Salbei, Ruqaa“
- „Designer: entwirf eine Gender-Reveal-Einladung“
- „Marketing: Wochenplan + 5 Reel-Skripte für die Baby-Zeitung“
- „Recherche: Wo bekomme ich günstige Bilderrahmen 50×70 und was kostet der Versand?“

## Manuell
Die `*-editor.html` im Browser öffnen, ausfüllen, „Als PDF speichern“.
Skripte brauchen Node.js + Playwright (`npm i playwright && npx playwright install chromium`).
