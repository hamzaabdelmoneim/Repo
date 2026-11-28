# Etsy-Shop: digitale Vorlagen

Zwei unabhängige Produktlinien. Tipp: auf Etsy als getrennte Shop-Abschnitte anlegen (oder später als zwei eigene Shops).

**Linie A: Baby & Gender Reveal**

| Ordner | Inhalt |
|---|---|
| `01-baby-zeitung/` | Baby-Zeitung zur Schwangerschaftsverkündung: Editor (im Browser öffnen), Vorschauen, Etsy-Listing |
| `03-gender-reveal-ratekarten/` | Gender Reveal: Ratekarten (4× A6) + Abstimmungs-Schild „Team Junge oder Team Mädchen?“ |
| `04-gender-reveal-party-set/` | Gender Reveal: Einladung (Druck + WhatsApp/Story), Willkommensschild, Cupcake-Topper, Wimpelkette, Rubbelkarten |

**Linie B: Islamische Kalligrafie**

| Ordner | Inhalt |
|---|---|
| `05-islamische-wandkunst/` | `premium-editor.html`: Querformat-Leinwand mit Gold-Relief auf Putz, Ton-in-Ton-Relief, Gold auf Schwarz, Schwarz minimal. Nimmt echte Kalligrafie-Dateien (PNG/SVG) und veredelt sie automatisch. `wandkunst-editor.html`: einfache Poster (Bogen/Kreis) |
| `02-arabisches-namensposter/` | Personalisiertes Namensposter in arabischer Kalligrafie |

**Werkzeuge**

| Ordner | Inhalt |
|---|---|
| `tools/` | Skripte, die aus einer `auftrag.json` fertige PDFs erzeugen |
| `bestellungen/` | ein Ordner pro Etsy-Bestellung |
| `.claude/agents/` | Agenten `designer` und `marketing` für Claude Code |

## Agenten benutzen
Claude Code in diesem Ordner starten und z. B. schreiben:
- „Designer: neue Bestellung 1234: Namensposter für Amira, Farbe Salbei, Ruqaa“
- „Designer: entwirf eine Gender-Reveal-Einladung“
- „Marketing: Wochenplan + 5 Reel-Skripte für die Baby-Zeitung“

## Manuell
Die `*-editor.html` im Browser öffnen, ausfüllen, „Als PDF speichern“.
Skripte brauchen Node.js + Playwright (`npm i playwright && npx playwright install chromium`).
