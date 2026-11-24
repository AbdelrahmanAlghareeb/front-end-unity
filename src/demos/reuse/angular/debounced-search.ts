import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { seedContacts } from '../../../shared/contacts';
import { debounced } from './debounced';

@Component({
  selector: 'app-debounced-search',
  imports: [FormsModule],
  template: `
    <input [(ngModel)]="query" placeholder="Search contacts" aria-label="Search" />
    <p class="hint">Typed: "{{ query() }}" · Searching for: "{{ search() }}"</p>
    <ul class="plain">
      @for (c of results(); track c.id) {
        <li>{{ c.name }}</li>
      }
    </ul>
  `,
})
export class DebouncedSearch {
  query = signal('');
  search = debounced(this.query, 400);
  results = computed(() =>
    seedContacts.filter((c) => c.name.toLowerCase().includes(this.search().toLowerCase())),
  );
}
