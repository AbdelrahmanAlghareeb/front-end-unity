import { effect, signal, type Signal } from '@angular/core';

/**
 * Reusable logic in Angular: a plain function that creates signals and
 * effects. Call it in an injection context (a field initializer or the
 * constructor), because effect() needs one.
 */
export function debounced<T>(source: Signal<T>, ms: number): Signal<T> {
  const result = signal(source());
  effect((onCleanup) => {
    const value = source();
    const timer = setTimeout(() => result.set(value), ms);
    onCleanup(() => clearTimeout(timer));
  });
  return result.asReadonly();
}
