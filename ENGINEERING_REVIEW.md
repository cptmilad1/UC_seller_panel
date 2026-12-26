# Engineering Review

Date: 2026-12-26

## Scope

This repository is a React/Vite frontend with feature-oriented modules under `src/features`. The available source review did not identify a backend workspace in this repository.

## Security priorities

- Keep API secrets and private credentials out of Vite client environment variables. Anything prefixed with `VITE_` is bundled for the browser.
- Treat all API responses and route parameters as untrusted.
- Enforce seller ownership and role permissions on the server, never only in the client UI.
- Review dependency advisories with `npm audit`.

## Performance and architecture

- Preserve feature-based boundaries.
- Lazy-load route-level features where bundle size justifies it.
- Use memoization only after profiling expensive renders.
- Paginate large seller/product tables and avoid rendering unbounded lists.
- Keep API access in feature-level service modules rather than embedding fetch logic in presentation components.

## Validation status

No automated tests, production build, browser profiling, or dependency audit were executed in this source-only review.
