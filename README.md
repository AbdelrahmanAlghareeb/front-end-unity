# Front-End Unity

Angular, Vue, React and Svelte compared side by side, one concept at a time.
See [PLAN.md](PLAN.md) for the full plan.

## Run

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run check      # type check
npm run format     # prettier
```

## Contacts apps

The same Contacts app in each framework, in `apps/` (see the site's "Contacts apps" page):

```bash
npm run app:angular   # http://localhost:4201
npm run app:vue       # http://localhost:5174
npm run app:react     # http://localhost:5175
npm run app:svelte    # http://localhost:5176
```

## Where things live

| Path                               | What                                                |
| ---------------------------------- | --------------------------------------------------- |
| `src/content/docs/`                | One `.mdx` page per concept                         |
| `src/demos/<concept>/<framework>/` | Real, runnable demo code; pages show it with `?raw` |
| `src/components/Compare.astro`     | Synced framework tabs: code + live demo             |
| `src/data/versions.ts`             | Pinned framework versions and API version data      |
| `src/shared/contacts.ts`           | Contacts example types and seed data                |
| `src/shared/mocks/`                | Fake REST API (MSW), start with `startMockApi()`    |

Each framework integration only compiles files under `src/demos/**/<framework>/`
(see `astro.config.mjs`), so keep demo files in the right folder.
