# Retro Portfolio — Julian Vazquez

My personal portfolio: a minimalist résumé with a retro CRT aesthetic, an animated 3D wireframe landscape, and custom pixel art.

## Stack

React 19 · TanStack Start (build-time prerendering) · TypeScript · Vite · Tailwind CSS v4 · Three.js

The deployed portfolio is fully static and service-free. Only `/` is prerendered; the published files need no SSR server, database, environment secrets, or backend. Three.js loads after hydration and uses a reference-image fallback if WebGL is unavailable.

## Local development

```sh
bun install
bun run dev
```

Run tests with `bun run test`.

## Production build

```sh
bun run build
bun run pages:prepare
```

The static site is written to `dist/client`. The preparation step verifies the prerendered HTML, adds `404.html` for client-side fallback routing, and creates `.nojekyll`.

For a repository named `retro-portfolio`, test its GitHub Pages asset paths locally with:

```sh
VITE_BASE_PATH=/retro-portfolio/ bun run build
VITE_BASE_PATH=/retro-portfolio/ bun run pages:prepare
```

Serve `dist/client` with any static file server under that same subpath. For a custom domain or a user/organization Pages site, use `VITE_BASE_PATH=/` instead.

## Deploy to GitHub Pages

1. Push this repository to GitHub with `main` as the default branch.
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
3. Push to `main`, or run **Deploy to GitHub Pages** manually from the Actions tab.

`.github/workflows/deploy-pages.yml` installs dependencies, runs the tests, prerenders the site, and deploys only `dist/client`. The workflow derives `/REPOSITORY_NAME/` from the current repository, so JavaScript, CSS, images, and the favicon keep working at `https://USERNAME.github.io/REPOSITORY_NAME/`. No server is deployed.

## Edit content

Portfolio entries and contact links live in `src/content/portfolio.json`, with types in `src/content/portfolio.ts`. The page layout is in `src/routes/index.tsx`, and theme styles are in `src/styles.css`.

## Contact

[Email](mailto:julianv3534@gmail.com) · [GitHub](https://github.com/Julianv3534) · [X](https://x.com/Julo_vazquez)
