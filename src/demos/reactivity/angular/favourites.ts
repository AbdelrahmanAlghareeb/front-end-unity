import { Component, computed, signal } from '@angular/core';
import { seedContacts, type Contact } from '../../../shared/contacts';

@Component({
  selector: 'app-favourites',
  template: `
    <p>{{ count() }} favourites: {{ names() || 'none' }}</p>
    <ul class="plain">
      @for (c of contacts(); track c.id) {
        <li class="row">
          <button type="button" (click)="toggle(c.id)" [attr.aria-pressed]="c.favourite">
            {{ c.favourite ? '★' : '☆' }}
          </button>
          {{ c.name }}
        </li>
      }
    </ul>
    <button type="button" (click)="add()">Add contact</button>
  `,
})
export class Favourites {
  // State: a signal holding an array
  contacts = signal<Contact[]>(seedContacts);

  // Derived: recalculated only when `contacts` changes
  count = computed(() => this.contacts().filter((c) => c.favourite).length);
  names = computed(() =>
    this.contacts()
      .filter((c) => c.favourite)
      .map((c) => c.name.split(' ')[0])
      .sort()
      .join(', '),
  );

  toggle(id: number) {
    // Signals compare by reference: create new objects, don't mutate
    this.contacts.update((list) =>
      list.map((c) => (c.id === id ? { ...c, favourite: !c.favourite } : c)),
    );
  }

  add() {
    this.contacts.update((list) => [...list, newContact(list.length + 1)]);
  }
}

const newContact = (id: number): Contact => ({
  id: id + 100,
  name: `New Person ${id}`,
  email: '',
  phone: '',
  role: 'other',
  favourite: true,
  tags: [],
});
