# Engineering Hub — six personal site designs

A collection of **six independent, interactive web design concepts** for a software engineer’s portfolio, writing, notes, side projects and developer tools. No front-end build, dependencies, external assets, telemetry, API keys or database.

## Explore the designs

| Design | Style | Directory |
|---|---|---|
| Engineering Workspace | Crisp grid, cobalt typography and dark interactive examples | [zed-journal/](zed-journal/) |
| Workbench | Project-first portfolio with interactive previews, soft colors and motion | [workbench/](workbench/) |
| Workbench Glass | macOS-inspired sidebar workspace, light/dark themes and gallery/list views | [workbench-mac/](workbench-mac/) |
| Engineering Atlas | Editorial journal meets a technical workspace, with animated execution diagrams | [hybrid/](hybrid/) |
| Field Journal | Writing-first engineering journal, moss-green editorial style | [field-journal/](field-journal/) |
| The Lab Book | Technical notebook with terminal-inspired details and working utilities | [lab-book/](lab-book/) |

Start at the [design chooser](index.html) to browse all six. The archive includes ten earlier visual concepts: [initial sketches](concepts/initial.html) and [refined sketches](concepts/refined.html). Unlike the six full sites, these are visual mockups. Each design has its own entry page and hash-based navigation.

## Run locally

Requires Node.js 18 or newer. No installation is required.

```sh
npm start
```

Open <http://127.0.0.1:4173/>. To run on a different port, set the `PORT` environment variable.

## Interactive demos

- JSON validation, pretty printing and minification.
- Diagram Builder: turn an edge list into a readable system flow.
- Token Counter: approximate text token counts (not a model-specific tokenizer).
- Cron Builder: validate five-field cron and preview UTC runs.
- Agent recovery lab and execution trace: simulate checkpoints, failure and replay.
- Agentstash artifact browser: inspect and download illustrative artifacts.
- Local search, reduced-motion preferences and responsive layouts.

The project descriptions, metrics, workflow logs and artifacts are illustrative. Nothing connects to corporate or production systems. No authentication is included; use an approved authenticated host for real internal or sensitive content.

## Project structure

```text
index.html          Six-design chooser
assets/             Shared content, logic, CSS and motion for the journal themes
field-journal/      Editorial journal
lab-book/           Technical notebook
hybrid/             Engineering Atlas
zed-journal/         Zed-inspired personal site
workbench/          Standalone portfolio
workbench-mac/      Standalone macOS-inspired variant
concepts/           Archived design explorations (10 visual mockups)
tests/              Utility and workflow logic tests
server.mjs          Local static server
```

```sh
npm test
```

The designs can be served as static files from any static host using relative URLs, including GitHub Pages. Original sample content can be edited in `assets/content.js` (journal variants), `workbench/app.js` and `workbench-mac/app.js`.

## Design references

Workbench takes broad inspiration from project-gallery portfolios, including [Marco Cornacchia's work page](https://www.marco.fyi/work), without copying its assets or exact design. Workbench Glass adapts published principles from [BAMA's mac-design skill](https://github.com/daveebbelaar/bama/tree/main/skills/design/mac-design) for a web interface, not a native application.

### Typography — Engineering Workspace (`zed-journal/`)

The site uses local system fonts; there are no external font downloads.

| Role | Current design | CSS font stack |
|---|---|---|
| Headlines and article headings | Georgia | `Georgia, "Times New Roman", serif` |
| Blog prose, dates, table of contents and code | System monospace (typically SF Mono on macOS) | `ui-monospace, "SFMono-Regular", Consolas, monospace` |
| Navigation, controls and general UI | System sans-serif (San Francisco on macOS, Segoe UI on Windows) | `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` |

#### Typography on Zed's website

The original [Zed blog](https://zed.dev/blog) uses its own bundled web fonts. The following families were confirmed from the site's font preloads, stylesheet declarations and [article markup](https://zed.dev/blog/gpui-own-repository) on 26 December 2026.

| Font | Role on zed.dev | Approximation in this design |
|---|---|---|
| IBM Plex Serif (variable, 300–700; normal and italic) | Large page titles, featured article titles and section headings | Georgia |
| iA Writer Quattro S (regular, bold, italic and bold italic) | Default site text, article body, archive titles and standard navigation | System monospace in the blog; system sans-serif in navigation |
| Lilex (regular) | Monospaced metadata, dates, subheaders and code typography | System monospace |
| IBM Plex Sans | Additional sans-serif web font declared by the site; not the default blog prose font | System sans-serif |

iA Writer Quattro S has a technically styled, proportional design. The reference blog's body text is therefore not a conventional fixed-width monospace font. The fonts listed above refer to the website, not the editor's configurable UI or buffer fonts. This project uses system-font approximations and does not bundle Zed's font files.

Sources: [Zed blog](https://zed.dev/blog), [example article](https://zed.dev/blog/gpui-own-repository), [Zed attributions](https://zed.dev/attributions). Website font assignments were identified from the live HTML and CSS, including `font-plex-serif`, `font-zed-mono` and the default `writer` family.
