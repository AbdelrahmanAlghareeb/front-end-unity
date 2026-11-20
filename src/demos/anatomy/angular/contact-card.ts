import { Component, computed, input, output, signal } from '@angular/core';
import type { Contact } from '../../../shared/contacts';

@Component({
  selector: 'app-contact-card',
  template: `
    <article class="card" [class.favourite]="favourite()">
      <div>
        <h3>{{ contact().name }}</h3>
        <p>{{ subtitle() }}</p>
      </div>
      <button type="button" (click)="toggle()" [attr.aria-pressed]="favourite()">
        {{ favourite() ? '★ Favourite' : '☆ Add to favourites' }}
      </button>
    </article>
  `,
  styles: `
    h3 {
      text-transform: capitalize;
    }
  `,
})
export class ContactCard {
  // Input from the parent
  contact = input.required<Contact>();

  // Event to the parent
  favouriteChange = output<boolean>();

  // Local state, starts from the input
  favourite = signal(false);

  // Derived value
  subtitle = computed(() => `${this.contact().role} · ${this.contact().email}`);

  ngOnInit() {
    this.favourite.set(this.contact().favourite);
  }

  toggle() {
    this.favourite.update((f) => !f);
    this.favouriteChange.emit(this.favourite());
  }
}
