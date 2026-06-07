# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

This is a minimal Vite + TypeScript single-page app. The runtime entrypoint is `index.html`, which loads `src/main.ts` as the only application bootstrap. `src/main.ts` renders the page into `#app`, imports the shared stylesheet, and wires up the counter behavior from `src/counter.ts`. Static assets are served from `src/assets/` and `public/`.

`src/style.css` contains the full visual layout and most of the app styling. The current codebase is intentionally small, so changes usually fall into one of three buckets:
- UI/content updates in `src/main.ts`
- interaction logic in `src/counter.ts`
- presentation/layout updates in `src/style.css`

## Common commands

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Type-check the app directly:

```bash
npx tsc --noEmit
```

Run a single test:

- There is no test runner configured in this repository yet.

## Architecture notes

- The app is a plain client-side Vite entry with no framework.
- `index.html` is the actual entrypoint; it mounts `#app` and loads `/src/main.ts` as an ES module.
- `src/main.ts` builds the page with a template string and then initializes the button counter with `setupCounter(...)`.
- `src/counter.ts` is the only interaction module today and owns the click handler/state for the counter button.
- `src/style.css` relies heavily on CSS variables and nested rules for the full page layout, responsive behavior, and theme-dependent styling.
- `tsconfig.json` is set up for strict bundler-style TypeScript with `noEmit`, so the build pipeline is `tsc` for type-checking followed by Vite for bundling.

## Repository conventions

- Keep imports extension-aware when following the existing pattern (`./file.ts`).
- Favor small direct edits over adding abstractions; the project is intentionally simple.
- If you add tests later, update this file with the exact command to run the whole suite and a single test.
