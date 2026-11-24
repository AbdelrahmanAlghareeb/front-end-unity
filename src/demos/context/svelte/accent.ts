import { createContext } from 'svelte';

/** Type-safe getter/setter pair for one piece of context. */
export const [getAccent, setAccent] = createContext<{ color: string }>();
