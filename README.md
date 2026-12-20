# Aneta Vostrá — CV

A one-page static web resume. No build step.

- `index.html` — English content
- `cs/index.html` — Czech version; keep it in sync when editing the English page
- `styles.css` — styling and colours (variables at the top)
- `script.js` — switches tabs based on the URL (`#education`, `#extracurriculars`, …)

When you change `styles.css` or `script.js`, bump the `?v=` number where both pages link them, so browsers fetch the new file instead of a cached one.

Every push to `main` updates https://anetavostra.com automatically.
