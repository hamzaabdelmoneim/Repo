# OmniRoute einrichten (auf deinem eigenen Computer)

OmniRoute ist ein Programm, das zwischen Claude Code und den KI-Anbietern sitzt.
Wenn dein Claude-Limit erreicht ist, schickt es die Anfragen automatisch an einen
anderen Anbieter weiter (z. B. GPT, GLM, Kimi oder kostenlose Kontingente).

- Projekt: https://github.com/cheaper-inference/OmniRoute (MIT-Lizenz, kostenlos)
- Getestete Version beim Schreiben dieser Anleitung: 3.8.55

> Wichtig: Das funktioniert nur auf deinem eigenen Rechner (Mac, Windows oder Linux),
> nicht in der Claude-App oder in Cloud-Sitzungen.

## 1. Voraussetzung

Node.js (Version 20 oder neuer) muss installiert sein: https://nodejs.org
Prüfen im Terminal:

```bash
node -v
```

## 2. Installieren und starten

```bash
npm install -g omniroute
omniroute
```

Danach öffnet sich das Dashboard im Browser unter `http://localhost:20128`.
(Alternativ gibt es auf der GitHub-Seite unter „Releases“ fertige Apps für Mac und Windows.)

## 3. Anbieter verbinden

Im Dashboard:

1. **Providers** öffnen und die Anbieter verbinden, die du nutzen willst.
   Für jeden brauchst du dort ein eigenes Konto bzw. einen API-Schlüssel.
   Viele haben ein kostenloses Kontingent.
2. Unter **Dashboard → API Keys** einen OmniRoute-Schlüssel erstellen.
3. Optional eine **Combo** anlegen: die Reihenfolge, in der die Anbieter
   ausprobiert werden (z. B. erst Claude, dann GPT, dann GLM).

## 4. Claude Code über OmniRoute starten

Am einfachsten:

```bash
omniroute launch
```

Oder von Hand (Mac/Linux), in einem neuen Terminal:

```bash
export ANTHROPIC_BASE_URL=http://localhost:20128
export ANTHROPIC_AUTH_TOKEN=DEIN_OMNIROUTE_SCHLÜSSEL
claude
```

Wichtig: Bei `ANTHROPIC_BASE_URL` kommt **kein** `/v1` ans Ende.

## 5. Wieder normal arbeiten (ohne OmniRoute)

Einfach ein neues Terminal öffnen, ohne die beiden `export`-Zeilen, und `claude` starten.

## Gut zu wissen

- **Datenschutz:** Alles, was du Claude zeigst, geht dann auch an die anderen
  Anbieter. Dazu gehören z. B. Kundennamen und Adressen aus `bestellungen/`.
  Für Kundendaten besser ohne OmniRoute arbeiten oder nur Anbieter nutzen,
  denen du vertraust.
- **Qualität:** Andere Modelle arbeiten anders als Claude. Ergebnisse
  (z. B. Designs, PDFs) können schlechter ausfallen.
- **Bedingungen:** Halte dich an die Nutzungsbedingungen der jeweiligen Anbieter.
  Verbinde dein Claude-Abo nur so, wie Anthropic es erlaubt.
- Hilfe: Ausführliche Anleitung im Projekt unter
  `docs/guides/CLAUDE-CODE-CONFIGURATION.md`.
