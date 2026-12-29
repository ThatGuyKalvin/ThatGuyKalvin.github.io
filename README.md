<p align="center">
  <a href="https://github.com/ThatGuyKalvin/thatguykalvin.github.io/actions/workflows/production.yaml">
    <img alt="Production Status" src="https://github.com/ThatGuyKalvin/thatguykalvin.github.io/actions/workflows/production.yaml/badge.svg" />
  </a>
  <a href="https://github.com/ThatGuyKalvin/thatguykalvin.github.io/actions/workflows/staging.yaml">
    <img alt="Staging Status" src="https://github.com/ThatGuyKalvin/thatguykalvin.github.io/actions/workflows/staging.yaml/badge.svg" />
  </a>
</p>

# Portfolio

The source of my portfolio, [kalvin.dev](https://www.kalvin.dev/). React and TypeScript, built with Vite and pre-rendered to static HTML.

- `app/src/content.ts` holds every word on the site.
- `app/src/Site.tsx` and `site.css` hold the page. It follows the system's light or dark theme.
- [docs/UX_GUIDELINES.md](docs/UX_GUIDELINES.md) has the rules the design follows.
- `infrastructure/terraform` sets up the Azure storage that hosts it.

## Develop

Needs Node 22 or later.

```
cd app
npm ci
npm run dev
```

## Check

```
npm run lint
npm run test:unit
npm run build
npm run preview
```

## Deploy

A push to `main` deploys to production. A push to `feature/**` deploys to staging.
