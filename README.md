# KaiserLicht (kaiserlicht.net)

Persönliche Website von Lars Kaiser: Landschaftsfotografie und Geo-Tools für den Unterricht.
Reines HTML/CSS/JavaScript, keine Build-Schritte. Gehostet über GitHub Pages.

## Fotos hinzufügen
1. JPG (ca. 2000 px lange Kante, Qualität ~80) in den Ordner `fotos/` legen.
2. In `fotos/fotos.js` eine Zeile ergänzen: `{ datei: "name.jpg", titel: "…", ort: "…", kategorie: "Thüringen" }`.
   Für Hochformat `hoch: true` ergänzen. Kategorien stehen oben in `KATEGORIEN`.

## Aufbau
- `index.html` – Startseite mit Galerie
- `geo/` – Geo-Tools (Globus, Gradnetz, Zeitzonen, Blockbild USA, Maßstab, Klimadiagramm)
- `assets/` – Stylesheet und lokal gehostete Schriften (keine Google-Fonts-Anfragen)
- `CNAME` – eigene Domain für GitHub Pages
