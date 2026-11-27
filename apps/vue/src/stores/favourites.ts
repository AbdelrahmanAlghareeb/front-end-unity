import { defineStore } from 'pinia';
import { ref } from 'vue';
import { api } from '../../../shared/api';

/** The favourites count in the header; pages call refresh() after changes. */
export const useFavourites = defineStore('favourites', () => {
  const count = ref(0);
  async function refresh() {
    count.value = (await api.list()).filter((c) => c.favourite).length;
  }
  return { count, refresh };
});
