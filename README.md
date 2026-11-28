# Retro Portfolio — Julian Vazquez

My personal portfolio: a minimalist portfolio with a retro CRT aesthetic, an animated 3D wireframe landscape, and custom pixel art.

## Stack

React 19 · TanStack Start · TypeScript · Vite · Tailwind CSS v4 · Three.js

The portfolio is static and service-free. The Three.js scene loads after hydration and uses a reference-image fallback if WebGL is unavailable.

## Local development

```sh
bun install
bun run dev
```

Run tests with `bun run test` and create a production build with `bun run build`.

## Edit content

Portfolio entries and contact links live in `src/content/portfolio.json`, with types in `src/content/portfolio.ts`. The page layout is in `src/routes/index.tsx`, and theme styles are in `src/styles.css`.

## Contact

[Email](mailto:julianv3534@gmail.com) · [GitHub](https://github.com/Julianv3534) · [X](https://x.com/Julo_vazquez)
