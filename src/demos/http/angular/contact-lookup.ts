import { Component, resource, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { listContacts } from '../../../shared/api';

@Component({
  selector: 'app-contact-lookup',
  imports: [FormsModule],
  template: `
    <div class="row">
      <input [(ngModel)]="query" placeholder="Search contacts" aria-label="Search" />
      <label class="check"
        ><input type="checkbox" [(ngModel)]="fail" /> Simulate server error</label
      >
      <button type="button" (click)="contacts.reload()">Reload</button>
    </div>

    @if (contacts.isLoading()) {
      <p class="hint">Loading…</p>
    }
    @if (contacts.error(); as err) {
      <p class="error">Failed: {{ err.message }}</p>
    } @else if (contacts.hasValue()) {
      <ul class="plain">
        @for (c of contacts.value(); track c.id) {
          <li>{{ c.name }}</li>
        } @empty {
          <li>No matches</li>
        }
      </ul>
    }
  `,
})
export class ContactLookup {
  query = signal('');
  fail = signal(false);

  // resource() re-runs the loader whenever `params` changes, and aborts the
  // previous request — no stale results, no manual cleanup.
  contacts = resource({
    params: () => ({ q: this.query(), fail: this.fail() }),
    loader: ({ params, abortSignal }) =>
      listContacts(params.q, { fail: params.fail, signal: abortSignal }),
  });
}
