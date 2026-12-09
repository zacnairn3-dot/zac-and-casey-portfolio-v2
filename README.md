# Zac & Casey — Portfolio (001)

A standalone, type-led portfolio site. Pure HTML/CSS/JS — no build step, no dependencies.
Same work and assets as the original site, restyled into a modern Swiss/brutalist system:
oversized Helvetica, parenthetical index numbers, and a **project-derived duotone palette**.

## Run locally

```sh
python3 -m http.server 8790 --directory .
```

Then open <http://localhost:8790>.

## Structure

- `index.html` — page shell (HUD, overlay nav, hero, work index, awards, contact). Sections are static; project panels, the index, and the awards board are rendered by JS.
- `script.js` — the `projects` array (content + media), the `tones` map (one signature colour per project), `awardsData`, and all interactions.
- `styles.css` — the whole design system.
- `assets/` — images, video posters, audio (self-contained copy).

## The palette

The home page is black. Each project page sits on a light grey (`#f0f0ee`), with its text in
the project's own colour, set per project in the `skins` map in `script.js` (`fg` for text,
`accent` for the ampersand and highlights). The `tones` map sets each name's colour on the home page.

| Project            | Page text colour      |
| ------------------ | --------------------- |
| ABC                | pub-timber brown      |
| X by Long White    | electric purple       |
| Hard Rated         | gunmetal grey         |
| WWF                | forest green          |
| No Ugly Gut        | coral red             |
| Realestate.co.nz   | signpost blue         |
| Black Heart Rum    | oxblood               |
| Post-it            | campaign teal         |
| Bulla Family Dairy | deep dairy teal       |

To re-theme a project, change its `skins` colours (and its `tones` hex for the home page). To reorder, reorder the `projects` array.

## Notes

- Vimeo films are click-to-load (poster first), so the page stays light until you play one.
- Black Heart's radio tracks use a custom audio player with expandable lyrics.
- Motion respects `prefers-reduced-motion`; the cursor-follow preview is disabled on touch.
