## Project architecture

- This is a React 19 JavaScript SPA built with Vite and TanStack Router. Keep the home and legal pages on TanStack Router; the home page uses section anchors.
- Keep business contact details in `src/lib/site.js` and catalog/editorial lists in `src/lib/data.js`.
- Keep the decorative R3F scene lazy-loaded with a static image fallback and local Lightformer lighting.
- Keep inquiry submission client-only and explicitly simulated; no delivery or persistence is implied until a form service is connected.
