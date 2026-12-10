# The Bookbox · source

Everything needed to rebuild the tester site lives here. The files at the repo root and in `m/` are build output.

| File | What it is |
|---|---|
| `tester.dc.html` | The box: `<helmet>` (fonts + CSS), the template (`{{path}}`, `<sc-if value>`, `<sc-for list as>`), and the `Component` script (state, tracking, reader, journal). |
| `data.mjs` | Items, shelves (bottom drawer), readers (one box per code), UI strings in EN/RO, stickers, Sheet endpoint. No names or emails. |
| `compile.mjs` | Compiles `tester.dc.html` into `app.js` (Preact runtime from `runtime.js` + compiled template + Component). |
| `runtime.js` | Vendored Preact runtime and template helpers (`t`, `v`, `s`, `o`, `M`). Don't edit. |
| `shell.html` | Page wrapper: viewport, title, version check, mobile fit script. `{{HELMET}}` and `{{V}}` are filled at build time. |
| `build_site.sh` | `bash build_site.sh` builds into `../site`; `bash build_site.sh deploy` also copies into the repo root and `m/`. |
| `fetch_texts.py` | Pulls a Standard Ebooks text into `../texts/<key>.json` for the in-box reader. |

Build needs Node and `esbuild` (fetched with `npx`). Preview any box with `?r=<code>&preview` so nothing is logged to the Sheet.

## Recovery note (10 Dec 2026)
The original source was lost with an old chat workspace. It was rebuilt from the live site:
- `data.mjs` regenerates the live `data.js` byte for byte.
- The template was decompiled from the live `app.js`; recompiling it gives an identical template tree.
- The Component script is the live code, de-minified, so its local variable names are short (`a`, `l`, `n`…).
- All ten boxes rendered the same DOM as the live site on desktop and mobile, with no errors.
