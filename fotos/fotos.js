// Liste der Fotos auf der Startseite.
// So kommt ein Foto dazu: JPG in diesen Ordner (fotos/) legen und hier eine Zeile ergänzen.
//   datei:     Dateiname im Ordner fotos/ (leer lassen = Platzhalter-Farbfläche)
//   titel:     Bildtitel
//   ort:       Aufnahmeort
//   kategorie: muss einer der Einträge in KATEGORIEN sein
//   hoch:      true für Hochformat, sonst Querformat
// Tipp: Für das Web auf ca. 2000 px lange Kante exportieren (Lightroom: Export > Bildgröße), JPG Qualität 80.

const KATEGORIEN = ["Thüringen", "Unterwegs", "Jahreszeiten"];

const FOTOS = [
  { datei: "", titel: "Saaletal im Abendlicht", ort: "Jena", kategorie: "Thüringen", farbe: ["#ffcfb3", "#e07a5f", "#3d405b"] },
  { datei: "", titel: "Morgennebel über den Hügeln", ort: "Saale-Holzland", kategorie: "Thüringen", hoch: true, farbe: ["#d8ecf2", "#7fb0b8", "#2a5e49"] },
  { datei: "", titel: "Kammweg im Winter", ort: "Thüringer Wald", kategorie: "Jahreszeiten", farbe: ["#f2f4f5", "#9cc6d0", "#1f4d3a"] },
  { datei: "", titel: "Küste bei Ebbe", ort: "Nordsee", kategorie: "Unterwegs", farbe: ["#e6eef0", "#8fb4c4", "#3b5966"] },
  { datei: "", titel: "Rapsfeld im Mai", ort: "Ostthüringen", kategorie: "Jahreszeiten", hoch: true, farbe: ["#fff3c4", "#e8c23a", "#4f6b2a"] },
  { datei: "", titel: "Sonnenuntergang am Grat", ort: "Alpen", kategorie: "Unterwegs", farbe: ["#fde2c9", "#ff6b4a", "#16392b"] },
  { datei: "", titel: "Herbst an der Saale", ort: "Dornburg", kategorie: "Jahreszeiten", farbe: ["#fbe1c0", "#c8703a", "#4a2e1f"] },
  { datei: "", titel: "Kernberge", ort: "Jena", kategorie: "Thüringen", hoch: true, farbe: ["#e9ece4", "#b9a98a", "#5a5a44"] },
];
