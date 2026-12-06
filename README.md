# Todo_Jack

A React practice app. It is still the starter screen; no todo features are built yet.
It is not deployed anywhere.

## Stack

- React 19, Bootstrap 5 (CSS only)
- Vite 8 for the dev server and production build
- Vitest + Testing Library for tests, ESLint for linting
- Node 22 or newer

On 2026-12-06 the tooling moved from Create React App (`react-scripts` 3.4.1) to Vite.
`react-scripts` is no longer maintained, and its dependency tree was the source of all
100 open Dependabot alerts; no in-place version bump could clear them.

## Scripts

Run `npm ci` once, then:

| Command | What it does |
| --- | --- |
| `npm start` (or `npm run dev`) | Dev server at http://localhost:3000 with hot reload |
| `npm run build` | Production build into `build/` |
| `npm run preview` | Serves the production build locally |
| `npm test` | Runs the tests once (`npm run test:watch` to watch) |
| `npm run lint` | Lints the source |

## Layout

- `index.html` - the page Vite serves; loads `src/main.jsx`
- `src/main.jsx` - mounts the app
- `src/App.jsx` - root component
- `public/` - static files served from the site root
- `vite.config.js` - build, dev-server and test settings

## Notes

- Files that contain JSX use the `.jsx` extension (Vite requires it).
- Environment variables, if ever added, must start with `VITE_` and are read from
  `import.meta.env` (not `process.env.REACT_APP_*`).
- The Create React App service-worker file was removed. It was only ever called to
  unregister, and nothing was deployed, so no worker exists in any browser.
