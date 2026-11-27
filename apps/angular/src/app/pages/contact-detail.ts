import { HttpClient, HttpErrorResponse, httpResource } from '@angular/common/http';
import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import type { Contact } from '../../../../shared/contacts';
import { Favourites } from '../favourites';

@Component({
  selector: 'app-contact-detail',
  imports: [RouterLink],
  template: `
    @if (notFound()) {
      <p>Contact not found. <a routerLink="/">Back</a></p>
    } @else if (contact.hasValue()) {
      @let c = contact.value();
      <h1>{{ c.favourite ? '★ ' : '' }}{{ c.name }}</h1>
      <dl>
        <dt>Email</dt>
        <dd>{{ c.email }}</dd>
        <dt>Phone</dt>
        <dd>{{ c.phone || '—' }}</dd>
        <dt>Role</dt>
        <dd>{{ c.role }}</dd>
      </dl>
      <div class="toolbar">
        <a routerLink="/">Back</a>
        <button type="button" (click)="remove(c)">Delete</button>
      </div>
    } @else {
      <p class="muted">Loading…</p>
    }
  `,
})
export class ContactDetail {
  // The :id route parameter, bound as an input
  id = input.required<string>();

  private http = inject(HttpClient);
  private router = inject(Router);
  private favourites = inject(Favourites);

  contact = httpResource<Contact>(() => `/api/contacts/${this.id()}`);
  notFound = computed(() => {
    const error = this.contact.error();
    return error instanceof HttpErrorResponse && error.status === 404;
  });

  async remove(contact: Contact) {
    if (!confirm(`Delete ${contact.name}?`)) return;
    await firstValueFrom(this.http.delete(`/api/contacts/${contact.id}`));
    this.favourites.refresh();
    this.router.navigate(['/']);
  }
}
