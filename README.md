# Lucent Medical Imaging: homepage design (preview)

A standalone preview of the new Lucent Medical Imaging homepage design. It is one static page with no build step.

Live preview: https://ai-workflow-labs.github.io/lucent-homepage-options/

Add `?motion=1` to the address to see the animations on a computer that is set to reduce motion. Add `?smooth=0` to turn off the smoothed mouse-wheel scrolling.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole page: markup, styles and the small scripts for the menus and the "How it works" tabs |
| `story.css`, `story.js` | bore.js: the "Through the bore" scene (hero dives into the scanner, then 01 signal → 02 reconstruction → 03 read on one canvas). The story layer: smooth scrolling, staggered reveals, word-by-word headings, the hero easing away, photo parallax and the reading-progress line |
| `footer.css`, `footer.js` | The compact footer: styles scoped to `#visit`, link groups on phones, copy address, today's hours, back to top |
| `img/` | Photos and the logo, all from the site's own image library |

All links point to the live site, www.lucentscan.com.

## View it locally

```
python -m http.server 5191
```

Then open http://localhost:5191/
