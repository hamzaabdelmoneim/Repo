# Etsy-Shop: digitale Vorlagen

| Ordner | Inhalt |
|---|---|
| `01-baby-zeitung/` | Baby-Zeitung zur Schwangerschaftsverkündung: Editor (im Browser öffnen), Vorschauen, Etsy-Listing |
| `02-arabisches-namensposter/` | Arabisches Kalligrafie-Namensposter: Editor, Vorschauen, Etsy-Listing |
| `03-gender-reveal-ratekarten/` | Gender Reveal: Ratekarten (4× A6) + Abstimmungs-Schild „Team Junge oder Team Mädchen?“ |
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
