import { Component, computed, signal } from '@angular/core';
import { roles, seedContacts, type Role } from '../../../shared/contacts';

type Filter = Role | 'all';

@Component({
  selector: 'app-contact-directory',
  template: `
    <div class="row" role="group" aria-label="Filter by role">
      @for (f of filters; track f) {
        <button type="button" [attr.aria-pressed]="filter() === f" (click)="filter.set(f)">
          {{ f }}
        </button>
      }
    </div>

    <ul class="plain">
      @for (c of visible(); track c.id; let i = $index) {
        <li>
          {{ i + 1 }}.
          @switch (c.role) {
            @case ('family') {
              🏠
            }
            @case ('work') {
              💼
            }
            @case ('friend') {
              🙂
            }
            @default {
              👤
            }
          }
          {{ c.name }}
          @if (c.favourite) {
            <strong>★</strong>
          } @else {
            <small>(not a favourite)</small>
          }
        </li>
      } @empty {
        <li>No {{ filter() }} contacts</li>
      }
    </ul>
  `,
})
export class ContactDirectory {
  filters: Filter[] = ['all', ...roles];
  filter = signal<Filter>('all');
  visible = computed(() =>
    seedContacts.filter((c) => this.filter() === 'all' || c.role === this.filter()),
  );
}
