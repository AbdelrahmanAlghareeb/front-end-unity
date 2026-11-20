import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { seedContacts } from '../../../shared/contacts';

@Component({
  selector: 'app-contact-search',
  imports: [FormsModule],
  template: `
    <div class="row">
      <!-- two-way binding -->
      <input [(ngModel)]="query" placeholder="Search contacts" aria-label="Search" />
      <!-- property + event binding -->
      <button type="button" [disabled]="!query()" (click)="query.set('')">Clear</button>
    </div>
    <label class="check">
      <input type="checkbox" [(ngModel)]="onlyFavourites" /> Favourites only
    </label>

    <!-- text binding -->
    <p>{{ results().length }} of {{ contacts.length }} contacts</p>

    <!-- attribute binding -->
    <ul class="plain" [attr.aria-label]="results().length + ' results'">
      @for (c of results(); track c.id) {
        <!-- class + style binding -->
        <li [class.favourite]="c.favourite" [style.font-weight]="c.favourite ? 600 : 400">
          {{ c.name }}
        </li>
      } @empty {
        <li>No matches for "{{ query() }}"</li>
      }
    </ul>
  `,
})
export class ContactSearch {
  contacts = seedContacts;
  query = signal('');
  onlyFavourites = signal(false);

  results = computed(() =>
    this.contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(this.query().toLowerCase()) &&
        (!this.onlyFavourites() || c.favourite),
    ),
  );
}
