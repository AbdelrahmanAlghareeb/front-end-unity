import { Component, inject } from '@angular/core';
import { seedContacts } from '../../../shared/contacts';
import { FavouritesStore } from './favourites-store';

// Two components that don't know about each other, sharing one store

@Component({
  selector: 'app-fav-header',
  template: `<p class="result">★ {{ store.count() }} favourites</p>`,
})
export class FavHeader {
  store = inject(FavouritesStore);
}

@Component({
  selector: 'app-fav-list',
  template: `
    <ul class="plain">
      @for (c of contacts; track c.id) {
        <li class="row">
          <button
            type="button"
            (click)="store.toggle(c.id)"
            [attr.aria-pressed]="store.isFavourite(c.id)"
          >
            {{ store.isFavourite(c.id) ? '★' : '☆' }}
          </button>
          {{ c.name }}
        </li>
      }
    </ul>
  `,
})
export class FavList {
  store = inject(FavouritesStore);
  contacts = seedContacts;
}

@Component({
  selector: 'app-state-demo',
  imports: [FavHeader, FavList],
  template: `<app-fav-header /><app-fav-list />`,
})
export class StateDemo {}
