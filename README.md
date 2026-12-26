# UC Seller Panel

A React-based seller panel frontend built with Vite. The repository is organized around feature modules under `src/features`.

## Technology

- React 19
- React Router 7
- Vite 8
- Tailwind CSS 4
- ESLint

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Quality checks

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project structure

- `src/App.jsx` - application entry component.
- `src/features/` - feature-oriented application modules.
- `src/main.jsx` - React bootstrap.
- `public/` - static assets.

This repository currently documents the frontend application. Configure any required API endpoints and secrets through environment variables; never place private credentials in client-side source code.
