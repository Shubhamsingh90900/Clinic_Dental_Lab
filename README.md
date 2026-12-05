# Canine Dental Lab

A React 19 JavaScript website built with Vite and TanStack Router. The production build is a static site with an `index.html` entry point, suitable for cPanel, Apache, or static hosting.

## Requirements

- Node.js 22 or newer
- npm

## Local development

```sh
npm ci
npm run dev
```

## Build and preview

```sh
npm run lint
npm run build
npm run preview
```

The production files are generated in `dist/`. For cPanel, upload the **contents** of `dist/` into `public_html/`, including `index.html` and `.htaccess`. Do not upload the parent `dist` folder itself. The Apache rewrite file sends page routes such as `/privacy-policy` back to the SPA entry point.

## Project notes

- Home and legal pages use TanStack Router; home navigation uses section anchors.
- Business contact information lives in `src/lib/site.js`; catalog and editorial data live in `src/lib/data.js`.
- The decorative 3D scene is lazy-loaded and has a static image fallback.
- Inquiry submission is an explicitly simulated client-side interaction. It does not send or persist inquiries until a form service is connected.
