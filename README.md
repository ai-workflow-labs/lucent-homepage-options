# Lucent homepage: design options (preview)

A standalone design preview of the Lucent Medical Imaging homepage. It is built as one scrolling "story", from the header to the footer, and every one of the 14 sections has 6 design options.

All copy is taken word for word from the live lucentscan.com homepage (`src/content.js`). All images come from the site's own photo library (`img/site/`).

## View it

Serve the folder over HTTP. Opening the file directly from disk works, but the header logo falls back to an image.

```
python -m http.server 5190
```

Then open http://localhost:5190/?motion=1

- `?motion=1` shows the animations even when the computer is set to reduce motion.
- The pill at the bottom follows the section in view. Press **1–6** on the pill, or on the keyboard, to switch that section's option.
- The chosen combination is saved in the URL (`?o=hero-1.services-3...`), so a link reproduces it.

## Edit it

Sources are in `src/`:

| File | What it holds |
|---|---|
| `content.js` | The live copy |
| `core.css`, `core.js` | Tokens, reveals, smooth scroll, the backdrop colour flow and the option switcher |
| `sec/<section>.js` | The six options of one section |

Rebuild `index.html` after editing:

```
cd src
python build.py
```
