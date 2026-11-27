import { httpResource } from '@angular/common/http';
import { Injectable, computed } from '@angular/core';
import type { Contact } from '../../../shared/contacts';

/** The favourites count in the header; pages call refresh() after changes. */
@Injectable({ providedIn: 'root' })
export class Favourites {
  private readonly all = httpResource<Contact[]>(() => '/api/contacts');
  readonly count = computed(() => (this.all.value() ?? []).filter((c) => c.favourite).length);
  refresh() {
    this.all.reload();
  }
}
