import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { seedContacts } from '../../../shared/contacts';

/** A Pinia "setup store": written like a composable, shared app-wide. */
export const useFavourites = defineStore('favourites', () => {
  const ids = ref(new Set(seedContacts.filter((c) => c.favourite).map((c) => c.id)));

  const count = computed(() => ids.value.size);
  const isFavourite = (id: number) => ids.value.has(id);

  function toggle(id: number) {
    if (ids.value.has(id)) ids.value.delete(id);
    else ids.value.add(id);
  }

  return { ids, count, isFavourite, toggle };
});
