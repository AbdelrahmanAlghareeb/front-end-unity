/**
 * Runes work in .svelte.ts files too. A class with $state fields is the usual
 * way to package reusable reactive logic. Create it during component setup,
 * because $effect needs a component to belong to.
 */
export class Debounced<T> {
  current = $state() as T;

  constructor(source: () => T, ms: number) {
    this.current = source();
    $effect(() => {
      const value = source();
      const timer = setTimeout(() => (this.current = value), ms);
      return () => clearTimeout(timer);
    });
  }
}
