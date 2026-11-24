import type { InjectionKey, Ref } from 'vue';

/** A typed key, so inject() knows what it gets back. */
export const AccentKey: InjectionKey<Ref<string>> = Symbol('accent');
