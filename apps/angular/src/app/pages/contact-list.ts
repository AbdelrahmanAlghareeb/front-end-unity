import { HttpClient, httpResource } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import type { Contact } from '../../../../shared/contacts';
import { Favourites } from '../favourites';
import { Session } from '../session';

@Component({
  selector: 'app-contact-list',
  imports: [RouterLink],
  template: `
    @if (signin()) {
      <p class="error">Sign in to add contacts.</p>
    }
    <div class="toolbar">
      <input
        [value]="q()"
        (input)="search($any($event.target).value)"
        placeholder="Search"
        aria-label="Search contacts"
      />
    </div>
    @if (contacts.isLoading()) {
      <p class="muted">Loading…</p>
    }
    <ul class="list" [class.compact]="session.compact()">
      @for (c of contacts.value() ?? []; track c.id) {
        <li>
          <button
            class="star"
            (click)="toggle(c)"
            [attr.aria-label]="c.favourite ? 'Remove favourite' : 'Add favourite'"
          >
            {{ c.favourite ? '★' : '☆' }}
          </button>
          <a [routerLink]="['/contacts', c.id]">{{ c.name }}</a>
          <span class="muted">{{ c.role }}</span>
        </li>
      } @empty {
        @if (!contacts.isLoading()) {
          <li>No contacts found.</li>
        }
      }
    </ul>
  `,
})
export class ContactList {
  // Query params arrive as inputs thanks to withComponentInputBinding()
  q = input('', { transform: (v: string | undefined) => v ?? '' });
  signin = input<string>();

  private router = inject(Router);
  private http = inject(HttpClient);
  private favourites = inject(Favourites);
  session = inject(Session);

  // Refetches whenever q() changes and cancels the previous request
  contacts = httpResource<Contact[]>(() => ({ url: '/api/contacts', params: { q: this.q() } }));

  search(q: string) {
    // The search lives in the URL (?q=), so it survives reloads
    this.router.navigate([], { queryParams: { q: q || null }, replaceUrl: true });
  }

  async toggle(contact: Contact) {
    await firstValueFrom(
      this.http.patch(`/api/contacts/${contact.id}`, { favourite: !contact.favourite }),
    );
    this.contacts.reload();
    this.favourites.refresh();
  }
}
