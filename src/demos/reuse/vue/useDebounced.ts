import { ref, watch, type Ref } from 'vue';

/** A composable: a function that uses Vue's reactivity and returns refs. */
export function useDebounced<T>(source: Ref<T>, ms: number) {
  const result = ref(source.value) as Ref<T>;
  watch(source, (value, _old, onCleanup) => {
    const timer = setTimeout(() => (result.value = value), ms);
    onCleanup(() => clearTimeout(timer));
  });
  return result;
}
