# Werkbank – phpBB 3.3.x Style

Helles Theme mit dunklem Navy-Chrome (Header, Kategorie-Leisten, Footer) und
blauem Akzent, basierend auf **prosilver**. prosilver selbst wird nicht
verändert – alle Anpassungen erfolgen ausschließlich per CSS-Overrides
(`theme/werkbank.css`), Templates werden vollständig von prosilver geerbt.

## Installation

1. Den Ordner `werkbank` nach `styles/` der phpBB-Installation kopieren:
   `styles/werkbank/`
2. Im ACP: **Anpassen → Stile → Stile installieren** → „Werkbank“ installieren.
3. Optional als Standard-Stil festlegen.

## Hinweise

- Voraussetzung: phpBB 3.3.x mit vorhandenem prosilver (Standard).
- Dark Mode folgt automatisch der Systemeinstellung des Browsers
  (`prefers-color-scheme`); ein manueller Umschalter würde Template-/JS-
  Anpassungen erfordern und ist bewusst nicht enthalten, um prosilver
  unangetastet zu lassen.
- Nach CSS-Änderungen im ACP den Style-Cache leeren
  (**Allgemein → Cache leeren**).
