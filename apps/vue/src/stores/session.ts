import { defineStore } from 'pinia';
import { ref } from 'vue';

/** App-wide UI state: a pretend sign-in and a display setting. */
export const useSession = defineStore('session', () => {
  const signedIn = ref(false);
  const compact = ref(false);
  return { signedIn, compact };
});
