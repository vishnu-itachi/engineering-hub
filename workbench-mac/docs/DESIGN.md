# Design plan — Workbench / Glass
A macOS-inspired web workspace, distinct from the original Workbench and from Apple's proprietary apps.

- Archetype: sidebar workspace with a sticky utility toolbar, responsive content gallery, and a content detail view.
- IA: Work, Writing, Notes, Tools, About; detail routes stay one level deep.
- Commands: Search (Cmd/Ctrl+K), Escape closes dialog; Gallery/List changes the work overview; Appearance cycles light/dark; sidebar navigates content and includes keyboard-accessible links.
- Empty states: search and artifact filtering show explicit no-match text; the existing JSON error explains invalid input.
- Feeling: calm, tactile and useful. Materials appear on navigation/chrome, not document surfaces; keep tinted project canvases and plain readable windows.
- Palette: cool mist #e8edf3, content #fbfcfd, ink #202531, accent #426bc4, subdued per-project backgrounds; dark uses slate surfaces and lighter accents.
- Type: local system UI font; monospace reserved for code, file types and metrics.
- Reference: https://github.com/daveebbelaar/bama/tree/main/skills/design/mac-design (design guidance adapted to the browser, not a SwiftUI implementation).
