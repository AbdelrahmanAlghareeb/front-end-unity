import { SvelteSet } from 'svelte/reactivity';
import { seedContacts } from '../../../shared/contacts';

/** Shared state in Svelte: a module that exports one reactive object. */
class Favourites {
  // SvelteSet is a Set whose add/delete are tracked
  ids = new SvelteSet(seedContacts.filter((c) => c.favourite).map((c) => c.id));

  get count() {
    return this.ids.size;
  }

  isFavourite(id: number) {
    return this.ids.has(id);
  }

  toggle(id: number) {
    if (this.ids.has(id)) this.ids.delete(id);
    else this.ids.add(id);
  }
}

export const favourites = new Favourites();
