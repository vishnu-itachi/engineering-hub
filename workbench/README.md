# Workbench — engineering portfolio concept

An independent, responsive project gallery with interactive, browser-native engineering artifacts. No external assets, APIs, frameworks or corporate data. All projects and metrics are illustrative concepts.

## Preview
From the engineering-hub directory, run `npm start`, then open http://127.0.0.1:4173/workbench/.

The site is standalone: serve the workbench directory on its own static server if desired. It uses hash routes and contains its own HTML, JavaScript and CSS.

- Interactive simulated agent trace with replay
- Filterable artifact browser, preview and download
- JSON validation, formatting, minification and copying
- Project detail pages, writing, notes, profile and local search
- Responsive layout, reduced-motion support and keyboard navigation

## Motion
Native View Transitions animate gallery filtering and morph the selected project preview on supported browsers. CSS and the Web Animations API add restrained entrance, hover, modal and demo feedback. Browsers without native transitions use animated gallery reflow and an inert preview-window morph instead. Navigation remains functional without native transitions, and the system's reduced-motion preference disables animation.
