# Front-End Unity — Plan

A website that teaches **Angular, Vue, React and Svelte side by side**, one concept at a time.
Each page shows the same idea in all four frameworks, with code and a live demo,
so a developer who knows one framework can map it to the others.

---

## 1. Goals

- **Rosetta stone:** "I know `useEffect` — what is that in Angular, Vue and Svelte?" answered in one screen.
- **Same example everywhere:** every concept is shown on the same small app (section 2), so the only thing that changes between columns is the framework.
- **Code that runs:** every snippet on the page is the real source of a live demo, so the code can never drift from what works.
- **Modern APIs first, history shown:** current APIs are the default — Angular (standalone, signals, `@if`/`@for`), Vue 3 (Composition API, `<script setup>`), React 19 (hooks, actions), Svelte 5 (runes). Older but still common APIs are shown too, marked with the version they come from (section 5).

Audience: developers who know one of the four and want to learn or compare another.

---

## 2. Shared example: "Contacts" mini-app

A small contact manager — practical, and it naturally touches almost every concept:

| Part of the app                                                                         | Concepts it demonstrates                                                |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Contact list with search box                                                            | templating, lists & keys, binding, derived state (filtered list)        |
| Contact card component                                                                  | component anatomy, props/inputs, events/outputs, slots                  |
| "Add / edit contact" form (name, email, phone, role select, "favourite" checkbox, tags) | every form approach, validation, async validation (email already taken) |
| Contact detail page `/contacts/:id`                                                     | routing, route params, guards/loaders                                   |
| Load & save from a fake REST API                                                        | HTTP, loading/error states, side effects, lifecycle                     |
| Favourites count in the header                                                          | global state, DI / context                                              |
| Light/dark toggle                                                                       | styling, provide/inject                                                 |

Each concept page shows only the slice it needs (e.g. the binding page shows just the search box), but every slice comes from the same app. The full app is also available as one finished project per framework at the end.

---

## 3. Concept list (the content)

★ = in the MVP.

### Basics

1. ★ **Project structure & tooling** — `ng new` / `npm create vue` / Vite + React / `npx sv create`; folder layout, entry point, config files, build output.
2. ★ **Component anatomy** — decorator class vs. `.vue` SFC vs. function component vs. `.svelte` file; where template, logic and styles live.
3. **Templating** — interpolation, conditionals (`@if` / `v-if` / `&&`·ternary / `{#if}`), lists (`@for` / `v-for` / `.map()` / `{#each}`), keys/track.

### Data & reactivity

4. ★ **Data binding** — interpolation, property, attribute/class/style, event, two-way (`[(ngModel)]`·`model()` / `v-model`·`defineModel()` / controlled `value`+`onChange` / `bind:value`·`$bindable()`).
5. **Reactivity & state** — `signal()` vs. `ref`/`reactive` vs. `useState` vs. `$state`; mutable vs. immutable updates.
6. **Derived state** — `computed()` vs. `computed()` vs. `useMemo`/compute in render vs. `$derived`.
7. **Side effects** — `effect()` vs. `watch`/`watchEffect` vs. `useEffect` vs. `$effect`.
8. **Rendering model** — zone.js → zoneless signals; Vue dependency tracking; React re-render + reconciliation + React Compiler; Svelte compiler + fine-grained runes (no virtual DOM).

### Components

9. ★ **Lifecycle hooks** — mapping table + timeline diagram: `ngOnInit`/`afterNextRender`/`ngOnDestroy`·`DestroyRef` ↔ `onMounted`/`onUnmounted` ↔ `useEffect` + cleanup ↔ `onMount`/`$effect` teardown/`onDestroy`. Demo logs the hook order.
10. **Component communication** — `input()`/`output()` vs. props/emits vs. props/callbacks vs. `$props()`/callback props.
11. **Content projection** — `<ng-content>` vs. slots vs. `children`/render props vs. snippets (`{#snippet}` / `{@render}`).
12. **Code reuse** — directives & services vs. composables & custom directives vs. custom hooks vs. `.svelte.ts` rune modules & actions (`use:`).

### Forms (expanded — see section 5)

13. ★ **Forms overview** — one page comparing every approach in every framework.
14. ★ **One page per approach** — e.g. "Angular reactive forms", "React form actions", "Svelte `bind:` forms".
15. **Validation** — built-in, custom, async, cross-field; schema libraries (Zod, Valibot, Standard Schema).

### App architecture

16. **Dependency injection / context** — `inject()` & providers vs. `provide`/`inject` vs. Context vs. `setContext`/`getContext`.
17. **Global state** — signal services / NgRx Signal Store vs. Pinia vs. Zustand / Redux Toolkit vs. shared `$state` in `.svelte.ts` modules.
18. **Routing** — Angular Router vs. Vue Router vs. React Router vs. SvelteKit file-based routing.
19. **HTTP & data fetching** — `HttpClient`/`httpResource` vs. `fetch` + composables vs. `use()`/TanStack Query vs. SvelteKit `load`.
20. **Styling & encapsulation** — view encapsulation vs. `<style scoped>` vs. CSS Modules / CSS-in-JS vs. component-scoped `<style>` by default.

### Beyond

21. **TypeScript support** — how typed each API is out of the box.
22. **Performance** — lazy loading, `@defer`, `v-memo`/`KeepAlive`, `memo`/`Suspense`, Svelte's compile-time output.
23. **Testing** — TestBed vs. Vue Test Utils vs. Testing Library (all four) with Vitest.
24. **SSR & meta-frameworks** — Angular SSR / Analog vs. Nuxt vs. Next.js vs. SvelteKit.
25. **Cheat sheet** — one big mapping table of every term on the site.

---

## 4. Page template (every concept page looks the same)

1. **One-line summary** — what the concept is, framework-neutral.
2. **Mental model** — how each framework thinks about it.
3. **Side-by-side code** — choose which frameworks to compare (default: "the one I know" + one other). Two in columns, four in a 2×2 grid on wide screens; tabs on mobile.
4. **Live demo** for each snippet.
5. **Mapping table** — term ↔ term ↔ term ↔ term.
6. **Version badges** — every API shows "since vX" and a status: _stable_, _experimental_, _legacy_.
7. **Gotchas** — mistakes when coming from another framework (stale closures in React, losing reactivity when destructuring in Vue, forgetting to unsubscribe in Angular, mutating `$state.raw` in Svelte).
8. **Further reading** — official docs links for all four.
9. **Prev / next** navigation.

---

## 5. Forms — every approach, with versions

The forms section is the deepest part of the site. The overview page shows the table below; each row gets its own page with the Contacts form built that way, plus validation and submit.

Version numbers are the release where the API first became available. **Before writing each page, re-check status against the pinned version's docs** — experimental APIs move fast.

### Angular

| Approach                               | Key APIs                                                                         | Since                                                     | Status | When to use                           |
| -------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------- | ------ | ------------------------------------- |
| Template-driven forms                  | `FormsModule`, `[(ngModel)]`, `#f="ngForm"`, `required`/`email` attributes       | 2.0 (2016)                                                | Stable | Small, simple forms                   |
| Reactive forms (untyped)               | `FormGroup`, `FormControl`, `FormBuilder`, `Validators`                          | 2.0 (2016)                                                | Stable | Legacy code you'll meet in older apps |
| Strictly typed reactive forms          | `FormGroup<{...}>`, `NonNullableFormBuilder`                                     | 14 (2022)                                                 | Stable | Default for complex forms today       |
| Signal two-way binding (custom inputs) | `model()`                                                                        | 17.2 (2024)                                               | Stable | Building your own form controls       |
| Custom form control                    | `ControlValueAccessor`                                                           | 2.0                                                       | Stable | Integrating custom widgets with forms |
| Signal forms                           | `@angular/forms/signals`: `form()`, `[formField]`, schema validators, `submit()` | 21 (2025) experimental → **22 stable** (verified at 22.3) | Stable | Default for new forms                 |

### Vue

| Approach                           | Key APIs                                                    | Since        | Status                | When to use                 |
| ---------------------------------- | ----------------------------------------------------------- | ------------ | --------------------- | --------------------------- |
| `v-model` on native inputs         | `v-model`, modifiers `.lazy` `.number` `.trim`              | 1.0 / 2.0    | Stable                | Most forms                  |
| Component `v-model` (props + emit) | `modelValue` + `update:modelValue`, multiple `v-model:name` | 3.0 (2020)   | Stable                | Custom inputs, pre-3.4 code |
| `defineModel()`                    | `const model = defineModel()`                               | 3.4 (2023)   | Stable                | Custom inputs — current way |
| Options API forms                  | `data()` + `v-model` + `methods`                            | 2.x          | Stable (legacy style) | Reading older code          |
| VeeValidate                        | `useForm`, `useField`, Zod/Yup schemas                      | v4 for Vue 3 | Stable                | Large forms with validation |
| FormKit                            | `<FormKit>` schema-driven inputs                            | v1 (2023)    | Stable                | Form-heavy apps             |
| TanStack Form (Vue)                | `useForm`                                                   | v1 (2025)    | Stable                | Cross-framework teams       |

### React

| Approach            | Key APIs                                            | Since                   | Status                            | When to use                            |
| ------------------- | --------------------------------------------------- | ----------------------- | --------------------------------- | -------------------------------------- |
| Controlled inputs   | `value` + `onChange` + `useState`                   | 0.x / hooks 16.8 (2019) | Stable                            | Live validation, dependent fields      |
| Uncontrolled inputs | `defaultValue`, `useRef`, read `FormData` on submit | Always                  | Stable                            | Simple forms, less re-rendering        |
| Form actions        | `<form action={fn}>`                                | 19 (2024)               | Stable                            | Default for submit logic today         |
| Action state        | `useActionState` (was `useFormState` in canary)     | 19 (2024)               | Stable                            | Pending/error/result state of a submit |
| Submit status       | `useFormStatus` (`react-dom`)                       | 19 (2024)               | Stable                            | Disabling buttons while submitting     |
| Optimistic UI       | `useOptimistic`                                     | 19 (2024)               | Stable                            | Show the saved contact immediately     |
| React Hook Form     | `useForm`, `register`, resolvers (Zod)              | v7 (2021)               | Stable                            | Large forms, best performance          |
| Formik              | `<Formik>`, `useFormik`                             | v2 (2019)               | Stable, little active development | Reading older code                     |
| TanStack Form       | `useForm`                                           | v1 (2025)               | Stable                            | Type-safe, cross-framework             |

### Svelte

| Approach                          | Key APIs                                                     | Since                 | Status                    | When to use                          |
| --------------------------------- | ------------------------------------------------------------ | --------------------- | ------------------------- | ------------------------------------ |
| `bind:value` with plain variables | `let name = ''` + `bind:value`, `bind:checked`, `bind:group` | 3.0 (2019)            | Legacy syntax in Svelte 5 | Reading Svelte 3/4 code              |
| Runes + `bind:`                   | `let form = $state({...})` + `bind:value`                    | 5.0 (2024)            | Stable                    | Default today                        |
| Two-way component props           | `$bindable()`                                                | 5.0 (2024)            | Stable                    | Custom inputs                        |
| Function bindings                 | `bind:value={get, set}`                                      | 5.9 (2024)            | Stable                    | Transform/validate on the way in     |
| SvelteKit form actions            | `+page.server.ts` `actions`, `use:enhance`                   | SvelteKit 1.0 (2022)  | Stable                    | Server-side submit, works without JS |
| SvelteKit remote functions        | `form()` in `.remote.ts`                                     | SvelteKit 2.27 (2025) | Experimental — check      | Type-safe server forms               |
| Superforms                        | `superForm`, `superValidate` + Zod/Valibot                   | v2 (2024)             | Stable                    | SvelteKit forms with validation      |
| Felte / TanStack Form             | `createForm`                                                 | —                     | Stable                    | Client-only validation               |

### Cross-framework validation pages

- **Schema validation** with Zod / Valibot (and the Standard Schema spec that lets one schema work with most libraries above).
- **Async validation** — "email already exists" check against the fake API, in all four.
- **Cross-field validation** — "confirm email must match".
- **Accessible errors** — `aria-invalid`, `aria-describedby`, focusing the first error.

---

## 6. Site features

- **Framework preference:** "I know React" → that column is shown first on every page (remembered in `localStorage`).
- **Compare picker:** choose any 2–4 frameworks; synced tabs across all code blocks on a page.
- **Version filter:** hide legacy APIs, or show only what works in a chosen version.
- **Search** across all concepts and API names.
- **Cheat sheet** generated from all mapping tables.
- Dark / light theme, mobile layout, copy-code buttons.
- Later: "Open in StackBlitz" per demo, short quizzes per concept.

---

## 7. Tech stack (recommendation)

| Need             | Choice                                                                                        | Why                                                           |
| ---------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Site framework   | **Astro** + **Starlight**                                                                     | Content-first MDX pages; sidebar, search, dark mode built in. |
| Live demos       | Astro islands: `@astrojs/react`, `@astrojs/vue`, `@astrojs/svelte`, `@analogjs/astro-angular` | All four frameworks on one page, each only where needed.      |
| Code display     | Expressive Code (ships with Starlight)                                                        | Tabs, highlighting, line markers, copy button.                |
| Code ↔ demo sync | Import each demo file with `?raw`                                                             | The code shown _is_ the file that runs.                       |
| Fake API         | MSW (Mock Service Worker)                                                                     | Same mock REST API for all four demos, runs in the browser.   |
| Language         | TypeScript everywhere                                                                         |                                                               |
| Tests            | Vitest + Playwright (every demo mounts, no console errors)                                    |                                                               |
| Hosting          | Netlify / Vercel / GitHub Pages                                                               | Static build, preview per PR.                                 |

**Risks to check in Phase 0:**

- Angular-in-Astro (Analog) is the least mature integration. Fallback: StackBlitz embeds or iframes built with the Angular CLI.
- Router and SvelteKit-only features (form actions, remote functions, `load`) can't run as islands. Those pages use StackBlitz embeds of full projects instead.

---

## 8. Repository layout

```
front-end-unity/
├─ astro.config.mjs
├─ src/
│  ├─ content/docs/                 # one .mdx per concept
│  │  ├─ basics/structure.mdx
│  │  ├─ data/binding.mdx
│  │  ├─ components/lifecycle.mdx
│  │  └─ forms/
│  │     ├─ overview.mdx
│  │     ├─ angular-template-driven.mdx
│  │     ├─ angular-reactive.mdx
│  │     ├─ angular-signal-forms.mdx
│  │     ├─ vue-v-model.mdx
│  │     ├─ react-controlled.mdx
│  │     ├─ react-actions.mdx
│  │     ├─ svelte-runes-bind.mdx
│  │     └─ …
│  ├─ demos/                        # real, runnable demo code
│  │  └─ binding/
│  │     ├─ angular/search.component.ts
│  │     ├─ vue/Search.vue
│  │     ├─ react/Search.tsx
│  │     └─ svelte/Search.svelte
│  ├─ shared/                       # Contacts types, fake data, MSW handlers
│  ├─ components/                   # Compare, DemoFrame, MappingTable,
│  │                                # FrameworkPicker, VersionBadge
│  └─ data/
│     ├─ mappings.ts                # term mappings → cheat sheet
│     └─ versions.ts                # pinned versions + "since" data
├─ apps/                            # full Contacts app, one per framework
│  ├─ angular/ ├─ vue/ ├─ react/ └─ svelte/
└─ tests/
```

---

## 9. Phases

**Phase 0 — Setup & spike (1–2 days)**

- Astro + Starlight project with all four integrations.
- Spike: a counter in each framework on one page; confirm Angular works.
- Shared Contacts types, fake data, MSW handlers.
- Pin versions in `versions.ts`; lint, format, CI build.

**Phase 1 — MVP**

- Build `Compare`, `DemoFrame`, `MappingTable`, `FrameworkPicker`, `VersionBadge`.
- Pages: structure, component anatomy, data binding, lifecycle hooks.
- Forms overview + pages grouped by style: two-way bound, Angular reactive & signal, React uncontrolled & actions, custom controls. **Done.** Library pages (VeeValidate, FormKit, React Hook Form, Formik, TanStack Form, Superforms, Felte) and SvelteKit form actions / remote functions move to Phase 2.
- Deploy a preview.

**Phase 2 — Full content**

- **Batch 1 — done:** templating, reactivity & derived state, side effects, component
  communication, content projection, code reuse, DI/context, global state (Pinia, Zustand),
  styling, cheat sheet.
- **Batch 2 — done:** routing, HTTP & data fetching (live), rendering model (live), TypeScript,
  performance, testing, SSR & meta-frameworks. Routing/SSR/TS/performance/testing are code
  comparisons; the testing snippets are not run yet (planned test setup in Phase 3).
- **Batch 3 — done:** TanStack Form in all four (live), Vue VeeValidate & FormKit (live), React
  Hook Form & Formik (live), Svelte Felte (live) plus SvelteKit form actions, Superforms and
  remote functions (code; they need a SvelteKit app).
- **Batch 4 — done:** four full Contacts apps in `apps/` (Angular 22 zoneless + signal forms,
  Vue Router 5 + Pinia, React Router 8 data mode + Zustand, SvelteKit 3 form actions), run with
  `npm run app:<framework>`; described on the site's "Contacts apps" page.

**Phase 3 — Polish**

- **Done:** Vitest runs the Testing page's examples for real (`npm test`); Playwright smoke test
  on every page (loads, hydrates, no console errors), axe WCAG 2.1 AA in light and dark (all
  pass after contrast and focus fixes), keyboard-accessible framework tabs; lifecycle timeline
  and rendering-model diagrams; share image, Open Graph/Twitter tags, optional `SITE_URL` for
  canonical links and sitemap; CI runs all of it.
- **Done:** "Check yourself" quizzes (3 questions) on 20 concept pages, accessible radio groups,
  covered by axe and a Playwright test.
- **Done:** public repo `AbdelrahmanAlghareeb/front-end-unity`, CI green, deployed to GitHub Pages at
  https://abdelrahmanalghareeb.github.io/front-end-unity/ on every push. Lighthouse (mobile) on
  `/`, `/data/binding/`, `/architecture/http/`: 100 performance, accessibility, best practices
  and SEO.
- **Open:** StackBlitz buttons — the apps first need to be self-contained (no `../shared` import,
  no root `node_modules`, no symlink), because StackBlitz opens one folder as a project.

**Phase 4 — Maintenance**

- Re-check version badges and experimental APIs at each major framework release.

---

## 10. Definition of done for one concept page

- [ ] Code for all four frameworks lives in `src/demos/<concept>/` and runs.
- [ ] Uses the shared Contacts example.
- [ ] Follows the page template (section 4).
- [ ] Every API has a version badge, checked against official docs.
- [ ] Mapping entries added to `mappings.ts`.
- [ ] At least two gotchas.
- [ ] Official docs links for all four.
- [ ] Works on mobile and in dark mode.
