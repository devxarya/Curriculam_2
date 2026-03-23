# Directive: Generate Customer Overview DOCX

## Purpose
Convert the DigiBot Customer Overview markdown into a professionally styled, branded Word document.

## Inputs
- `output/DigiBot_Customer_Overview.md` — the source markdown content
- `directives/Company asset/Brand design identitiy.json` — brand colors and fonts
- `directives/Company asset/Digidocks logo (250 x 100 px).png` — company logo

## Execution
```bash
node execution/generate_docx.js
```

## Output
- `output/DigiBot_Customer_Overview.docx` — the final branded Word document

## Dependencies
- `docx` (npm) — Word document generation
- `marked` (npm) — Markdown parsing
- Install: `npm install docx marked`

## Styling Notes
- Uses muted professional colors from brand JSON (not bright/flashy)
- Logo in document header (right-aligned), page numbers in footer
- Table headers use `#E8EFF9` (muted blue-grey), blockquotes use `#EAEEF5`
- Headings: H1 = primary blue, H2 = dark blue, H3 = orange accent

## Known Issues / Self-Annealing Log
- **2026-02-22:** `marked` v15+ exports `lexer` on `require('marked')` directly, not via `{ marked }` destructuring. Fixed import.
- **2026-02-22:** npm packages must be installed at project root (not in subfolders like `scripts/`). Added `package.json` at root.
