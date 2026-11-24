import { Injectable, computed, signal } from '@angular/core';
import { seedContacts } from '../../../shared/contacts';

/** One instance for the whole app: a service with signals is a store. */
@Injectable({ providedIn: 'root' })
export class FavouritesStore {
  private readonly ids = signal(new Set(seedContacts.filter((c) => c.favourite).map((c) => c.id)));

  readonly count = computed(() => this.ids().size);
  readonly isFavourite = (id: number) => this.ids().has(id);

  toggle(id: number) {
    this.ids.update((ids) => {
      const next = new Set(ids);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
}
