import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Favourites } from './favourites';
import { Session } from './session';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <span class="brand">Contacts · Angular</span>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }"
          >All</a
        >
        <a routerLink="/contacts/new" routerLinkActive="active">Add</a>
        <a routerLink="/settings" routerLinkActive="active">Settings</a>
      </nav>
      <span>★ {{ favourites.count() }}</span>
      <button type="button" (click)="session.signedIn.update((s) => !s)">
        {{ session.signedIn() ? 'Sign out' : 'Sign in' }}
      </button>
    </header>
    <main><router-outlet /></main>
  `,
})
export class App {
  session = inject(Session);
  favourites = inject(Favourites);
}
