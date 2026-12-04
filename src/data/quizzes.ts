/**
 * "Check yourself" questions shown by <Quiz topic="…" /> at the end of a page.
 * `answer` is the index of the correct option. Wrap code in `backticks`.
 */
export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explain: string;
}

export const quizzes = {
  structure: [
    {
      question: 'Which file starts an Angular app?',
      options: ['`angular.json`', '`src/main.ts`', '`src/app/app.config.ts`', '`index.html`'],
      answer: 1,
      explain:
        '`main.ts` calls `bootstrapApplication(App, appConfig)`. `angular.json` configures the CLI.',
    },
    {
      question: 'Where do routes come from in SvelteKit?',
      options: [
        'A `routes.ts` config file',
        '`svelte.config.js`',
        'The folder structure under `src/routes/`',
        'The `sveltekit()` plugin options',
      ],
      answer: 2,
      explain:
        '`src/routes/contacts/[id]/+page.svelte` is the `/contacts/:id` page — no route config.',
    },
    {
      question: 'Which build tool do the Vue and React starters on this site use?',
      options: ['Webpack', 'Vite', 'esbuild only', 'Rollup only'],
      answer: 1,
      explain: '`npm create vue` and `npm create vite` both create Vite projects.',
    },
  ],

  anatomy: [
    {
      question: 'In which framework does the component code run again on every render?',
      options: ['Angular', 'Vue', 'React', 'Svelte'],
      answer: 2,
      explain:
        'A React component is a function that runs on every render, so state must live in hooks.',
    },
    {
      question: 'How does a Svelte 5 component receive inputs?',
      options: ['`export let name`', '`defineProps()`', '`input()`', '`let { name } = $props()`'],
      answer: 3,
      explain: '`$props()` is the runes way; `export let` is the Svelte 3/4 syntax.',
    },
    {
      question: 'Whose styles are scoped to the component by default?',
      options: ['Angular and Svelte', 'React and Vue', 'Only React', 'None of them'],
      answer: 0,
      explain:
        'Vue needs `<style scoped>`; plain CSS in React is global unless you use CSS Modules.',
    },
  ],

  templating: [
    {
      question: 'What is required in Angular’s `@for` block?',
      options: ['An `@empty` block', '`track`', 'An index variable', '`trackBy` function'],
      answer: 1,
      explain: '`@for (c of list; track c.id)` — `track` is mandatory.',
    },
    {
      question: 'Why can `{count && <Badge />}` misbehave in React?',
      options: [
        'It renders `0` when count is 0',
        'It throws when count is 0',
        'It always renders the badge',
        'JSX doesn’t allow `&&`',
      ],
      answer: 0,
      explain: '`0 && …` evaluates to `0`, which React renders. Use `count > 0 && …`.',
    },
    {
      question: 'How do you show a fallback when a Svelte list is empty?',
      options: ['`{#empty}`', '`{:else}` inside `{#each}`', '`{#if !list}`', '`@empty`'],
      answer: 1,
      explain: '`{#each list as c}…{:else}No items{/each}`.',
    },
  ],

  binding: [
    {
      question: 'Which is the Vue equivalent of Angular’s `[disabled]="busy"`?',
      options: ['`v-model="busy"`', '`@disabled="busy"`', '`:disabled="busy"`', '`bind:disabled`'],
      answer: 2,
      explain: '`:prop` is short for `v-bind:prop` — data flows into the element.',
    },
    {
      question: 'How does React do two-way binding on an input?',
      options: [
        '`v-model`',
        'It doesn’t: `value` plus an `onChange` that sets state',
        '`bind:value`',
        '`useBinding()`',
      ],
      answer: 1,
      explain: 'A controlled input gets `value` from state and updates it in `onChange`.',
    },
    {
      question: 'What does Angular need to bind an `aria-*` attribute?',
      options: ['`[aria-label]`', '`[attr.aria-label]`', '`(aria-label)`', 'Nothing special'],
      answer: 1,
      explain: 'Attributes without a DOM property need the `attr.` prefix in Angular.',
    },
  ],

  reactivity: [
    {
      question: 'You `push()` an item into an Angular signal’s array. What happens?',
      options: [
        'The view updates',
        'Nothing updates: the signal still holds the same array reference',
        'Angular throws an error',
        'Only computed values update',
      ],
      answer: 1,
      explain: 'Signals compare by reference — use `update(l => [...l, item])`.',
    },
    {
      question: 'Which two frameworks track deep mutations of objects and arrays?',
      options: ['Angular and React', 'React and Svelte', 'Vue and Svelte', 'Angular and Vue'],
      answer: 2,
      explain: 'Vue’s `ref`/`reactive` and Svelte’s `$state` use deep proxies.',
    },
    {
      question: 'What is the React equivalent of `computed()` / `$derived`?',
      options: [
        '`useEffect`',
        'Compute during render (with `useMemo` if expensive)',
        '`useState`',
        '`useRef`',
      ],
      answer: 1,
      explain: 'React re-runs the component, so derived values are plain expressions in render.',
    },
  ],

  effects: [
    {
      question: 'Which of these does NOT run on start by default?',
      options: ['Angular `effect()`', 'Vue `watch()`', 'React `useEffect`', 'Svelte `$effect`'],
      answer: 1,
      explain: '`watch` waits for the first change unless you pass `{ immediate: true }`.',
    },
    {
      question: 'How do you clean up a React effect (e.g. clear a timer)?',
      options: [
        'Call `onCleanup()`',
        'Use `useCleanup`',
        'Return a function from the effect',
        'React does it for you',
      ],
      answer: 2,
      explain: 'The returned function runs before the next run and on unmount.',
    },
    {
      question: 'How do Angular `effect()` and Svelte `$effect` know when to re-run?',
      options: [
        'You list dependencies in an array',
        'They track the signals/state they read',
        'They re-run on every render',
        'They poll every 100 ms',
      ],
      answer: 1,
      explain: 'Both track what they read automatically; React is the one with a dependency array.',
    },
  ],

  lifecycle: [
    {
      question: 'Where are Angular inputs first available?',
      options: ['The constructor', '`ngOnInit`', '`ngOnDestroy`', 'Field initializers'],
      answer: 1,
      explain:
        'Inputs are not set yet in the constructor; read them in `ngOnInit` or `computed()`.',
    },
    {
      question: 'What is Vue’s equivalent of Svelte’s `onMount`?',
      options: ['`onCreated`', '`onMounted`', '`onBeforeMount`', '`watchEffect`'],
      answer: 1,
      explain: '`onMounted` runs once the component’s DOM is in the page.',
    },
    {
      question: 'Why does a React effect run twice in development?',
      options: [
        'A bug in React 19',
        'StrictMode mounts, unmounts and mounts again to test your cleanup',
        'Vite hot reload',
        'Because of the dependency array',
      ],
      answer: 1,
      explain: 'Production runs it once. A correct cleanup makes the double run harmless.',
    },
  ],

  communication: [
    {
      question: 'How does a React child send an event to its parent?',
      options: ['`emit()`', '`output()`', 'By calling a function prop', '`dispatchEvent` only'],
      answer: 2,
      explain: 'The parent passes `onPick={select}`; the child calls `onPick(id)`.',
    },
    {
      question: 'What is Vue’s equivalent of Angular’s `output()`?',
      options: ['`defineProps`', '`defineEmits`', '`defineModel`', '`provide`'],
      answer: 1,
      explain: '`const emit = defineEmits<…>()` then `emit("pick", id)`.',
    },
    {
      question: 'Should a child change its props directly?',
      options: [
        'Yes, in all four',
        'Only in Svelte',
        'No — send an event and let the parent change its state',
        'Only in Vue',
      ],
      answer: 2,
      explain: 'Props are read-only by convention or by design in all four.',
    },
  ],

  projection: [
    {
      question: 'What is Svelte 5’s replacement for `<slot>`?',
      options: [
        '`<ng-content>`',
        'Snippets: `{#snippet}` and `{@render}`',
        '`children` prop only',
        '`<template>`',
      ],
      answer: 1,
      explain: 'Content between a component’s tags becomes its `children` snippet.',
    },
    {
      question: 'How does a Vue parent receive data from a scoped slot?',
      options: [
        '`<template #item="{ contact }">`',
        '`v-slot:contact`',
        'A render prop',
        '`let-contact`',
      ],
      answer: 0,
      explain: 'The child passes `<slot name="item" :contact="c">`; the parent destructures it.',
    },
    {
      question: 'What is special about Angular’s `<ng-content>`?',
      options: [
        'It can be rendered many times in a loop',
        'It is projected once, even inside `@if` or `@for`',
        'It only accepts text',
        'It needs a `TemplateRef`',
      ],
      answer: 1,
      explain: 'For repeated or conditional content, use `<ng-template>` with `ngTemplateOutlet`.',
    },
  ],

  reuse: [
    {
      question: 'What is Vue’s name for a reusable `useX()` function with reactive state?',
      options: ['Mixin', 'Composable', 'Directive', 'Plugin'],
      answer: 1,
      explain: 'Composables replaced mixins in Vue 3.',
    },
    {
      question: 'Where must a React custom hook be called?',
      options: [
        'Anywhere, including loops',
        'Only in effects',
        'At the top level of a component or another hook',
        'Only in event handlers',
      ],
      answer: 2,
      explain: 'Hooks must run in the same order every render, so never in conditions or loops.',
    },
    {
      question: 'Why does the Svelte `Debounced` class take `() => query` instead of `query`?',
      options: [
        'Classes can’t take strings',
        'A getter lets it track the value as it changes',
        'Runes require functions',
        'It’s faster',
      ],
      answer: 1,
      explain: 'Passing `query` would copy the current string once and never update.',
    },
  ],

  forms: [
    {
      question: 'Which framework ships built-in validators?',
      options: ['Vue', 'React', 'Svelte', 'Angular'],
      answer: 3,
      explain:
        'Angular has `Validators.*` and signal-forms rules; the others use your code or a library.',
    },
    {
      question: 'Which React 19 hook lets a button inside a form read its pending state?',
      options: ['`useActionState`', '`useFormStatus`', '`useOptimistic`', '`useTransition`'],
      answer: 1,
      explain: 'It only works in a component rendered inside the `<form>`.',
    },
    {
      question: 'What makes a Svelte component prop usable with `bind:value`?',
      options: ['`$state()`', '`$bindable()`', '`$derived()`', '`export let`'],
      answer: 1,
      explain: 'Only props declared with `$bindable()` can be bound from the parent.',
    },
  ],

  context: [
    {
      question: 'How do you get a new service instance for one Angular component and its children?',
      options: [
        '`providedIn: "root"`',
        'List it in that component’s `providers`',
        'Call `new Service()`',
        '`inject(Service, { new: true })`',
      ],
      answer: 1,
      explain: '`providedIn: "root"` gives one instance for the whole app.',
    },
    {
      question: 'In Vue, what should you `provide` so descendants see updates?',
      options: ['`ref.value`', 'The `ref` itself', 'A plain object', 'A string key'],
      answer: 1,
      explain: 'Providing `.value` passes a frozen copy.',
    },
    {
      question: 'Is Svelte context reactive on its own?',
      options: [
        'Yes, always',
        'No — share a `$state` object and change its properties',
        'Only in SvelteKit',
        'Only with `createContext`',
      ],
      answer: 1,
      explain: 'Replacing the object won’t reach children that already read it.',
    },
  ],

  state: [
    {
      question: 'Which is Vue’s official store library?',
      options: ['Vuex 5', 'Pinia', 'Zustand', 'Redux'],
      answer: 1,
      explain: 'Pinia replaced Vuex as the recommended store.',
    },
    {
      question: 'Why can module-level stores be risky with SSR?',
      options: [
        'They are slower',
        'The server shares them between all requests (users)',
        'They don’t work in Node',
        'They can’t be typed',
      ],
      answer: 1,
      explain: 'Create per-request stores (e.g. via context) when rendering on the server.',
    },
    {
      question: 'What does `useFavourites((s) => s.ids.size)` give you in Zustand?',
      options: [
        'A re-render on every store change',
        'A re-render only when that selected value changes',
        'A one-time read',
        'A promise',
      ],
      answer: 1,
      explain: 'Selectors keep components from re-rendering for unrelated changes.',
    },
  ],

  styling: [
    {
      question: 'How does Svelte scope component styles?',
      options: ['Shadow DOM', 'It adds a unique `svelte-*` class', 'CSS Modules', 'It doesn’t'],
      answer: 1,
      explain: 'Angular adds `_ngcontent-*` attributes; Vue adds `data-v-*` with `scoped`.',
    },
    {
      question: 'How do you use a reactive value inside a Vue `<style>` block?',
      options: ['`var(--x)` only', '`v-bind(color)`', '`{color}`', '`:style`'],
      answer: 1,
      explain: '`v-bind()` in CSS turns a reactive value into a CSS custom property.',
    },
    {
      question: 'What is the common way to pass data into CSS in all four?',
      options: [
        'Inline `<style>` tags',
        'A CSS custom property such as `--accent`',
        'Sass variables',
        'Class names only',
      ],
      answer: 1,
      explain: '`[style.--accent]`, `v-bind()`, `style={{ "--accent": c }}` and `style:--accent`.',
    },
  ],

  routing: [
    {
      question: 'How do you link to a page in SvelteKit?',
      options: ['`<Link to>`', '`<RouterLink>`', 'A plain `<a href>`', '`routerLink`'],
      answer: 2,
      explain: 'SvelteKit intercepts normal links for client-side navigation.',
    },
    {
      question: 'Which package do React Router 8 apps import from?',
      options: [
        '`react-router-dom`',
        '`react-router` (and `react-router/dom` for `RouterProvider`)',
        '`@react-router/web`',
        '`react-router-v8`',
      ],
      answer: 1,
      explain: '`react-router-dom` was removed in v8.',
    },
    {
      question: 'Why does Angular’s `**` route go last?',
      options: [
        'It’s a convention only',
        'The first matching route wins',
        'It must be lazy',
        'Angular sorts routes alphabetically',
      ],
      answer: 1,
      explain: 'Put it first and it would match every URL.',
    },
  ],

  http: [
    {
      question: 'What problem does cancelling the previous request solve?',
      options: [
        'Slow servers',
        'A stale response overwriting newer results',
        'CORS errors',
        'Large payloads',
      ],
      answer: 1,
      explain: 'Typing "ab" could show results for "a" if that request finishes last.',
    },
    {
      question: 'Which Angular API loads data from reactive params and exposes `isLoading()`?',
      options: ['`HttpClient.get`', '`resource()` / `httpResource()`', '`fetch`', '`AsyncPipe`'],
      answer: 1,
      explain: 'Both are stable since Angular 22.',
    },
    {
      question: 'How does the Svelte demo ignore stale responses?',
      options: [
        'An `AbortController`',
        '`{#await}` only shows the latest promise',
        'A debounce',
        'It doesn’t',
      ],
      answer: 1,
      explain: 'Each change makes a new `$derived` promise, and `{#await}` follows the newest.',
    },
  ],

  ssr: [
    {
      question: 'Which React components never ship JavaScript to the browser?',
      options: ['Client Components', 'Server Components', 'Lazy components', 'Memo components'],
      answer: 1,
      explain: 'Only components marked `"use client"` hydrate in the browser.',
    },
    {
      question: 'What is Vue’s main SSR framework?',
      options: ['Next.js', 'Nuxt', 'Analog', 'SvelteKit'],
      answer: 1,
      explain: 'Analog is for Angular, Next.js for React.',
    },
    {
      question: 'Why can `Date.now()` in a template cause trouble with SSR?',
      options: [
        'It’s not allowed on the server',
        'Server and browser render different HTML (hydration mismatch)',
        'It’s too slow',
        'It breaks the sitemap',
      ],
      answer: 1,
      explain: 'The same applies to `Math.random()` and the user’s timezone.',
    },
  ],

  typescript: [
    {
      question: 'How do you make a generic Vue component?',
      options: [
        '`<script setup lang="ts" generic="T">`',
        '`defineGeneric<T>()`',
        '`export default class<T>`',
        'Vue doesn’t support it',
      ],
      answer: 0,
      explain:
        'Svelte uses `generics="T"` on `<script>`; React and Angular use generic functions/classes.',
    },
    {
      question: 'Which tool type-checks `.svelte` files?',
      options: ['`tsc`', '`vue-tsc`', '`svelte-check`', '`ng build`'],
      answer: 2,
      explain: 'Vue uses `vue-tsc`; Angular checks templates in `ng build` with `strictTemplates`.',
    },
    {
      question: 'Where does Angular check template types?',
      options: [
        'Only in the editor',
        'During the build (`strictTemplates`)',
        'At runtime',
        'It doesn’t',
      ],
      answer: 1,
      explain: 'A typo in a template binding fails `ng build`.',
    },
  ],

  performance: [
    {
      question: 'Which Angular block loads a component only when it scrolls into view?',
      options: ['`@if (visible)`', '`@defer (on viewport)`', '`@lazy`', '`loadComponent`'],
      answer: 1,
      explain: 'The compiler also splits it into its own chunk.',
    },
    {
      question: 'Why can `memo()` fail to skip a React re-render?',
      options: [
        'It only works on class components',
        'A new object or function prop is "different" every render',
        'It needs `useMemo` inside',
        'It never skips renders',
      ],
      answer: 1,
      explain: '`style={{…}}` or `onClick={() => …}` creates a new value each time.',
    },
    {
      question: 'What should you do first about performance?',
      options: ['Add `memo` everywhere', 'Measure it', 'Switch framework', 'Turn on SSR'],
      answer: 1,
      explain: 'Most apps are fast enough; use the profiler before optimising.',
    },
  ],

  testing: [
    {
      question: 'What is the default unit test runner for new Angular projects since v21?',
      options: ['Karma', 'Jest', 'Vitest', 'Jasmine standalone'],
      answer: 2,
      explain: 'Karma was the default before.',
    },
    {
      question: 'How does Testing Library prefer to find elements?',
      options: [
        'By CSS class',
        'By role, label or text — like a user',
        'By test id only',
        'By component instance',
      ],
      answer: 1,
      explain: 'Tests then survive markup refactors that don’t change behaviour.',
    },
    {
      question: 'What must Svelte test files that use runes be named?',
      options: ['`*.spec.svelte`', '`*.svelte.test.ts`', '`*.runes.ts`', 'Any name'],
      answer: 1,
      explain: 'The `.svelte.` part lets the compiler process runes in the test.',
    },
  ],
} satisfies Record<string, QuizQuestion[]>;
