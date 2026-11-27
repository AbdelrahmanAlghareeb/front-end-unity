import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  FormField,
  email,
  form,
  minLength,
  pattern,
  required,
  submit,
} from '@angular/forms/signals';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { emptyContact, roles, type Contact } from '../../../../shared/contacts';
import { PHONE_PATTERN, messages } from '../../../../shared/validation';
import { Favourites } from '../favourites';

@Component({
  selector: 'app-contact-new',
  imports: [FormField],
  template: `
    <h1>Add contact</h1>
    <form (submit)="save($event)" novalidate>
      <div class="field">
        <label for="name">Name</label>
        <input id="name" [formField]="f.name" [attr.aria-invalid]="show(f.name())" />
        @if (show(f.name())) {
          <p class="error">{{ f.name().errors()[0].message }}</p>
        }
      </div>
      <div class="field">
        <label for="email">Email</label>
        <input
          id="email"
          type="email"
          [formField]="f.email"
          [attr.aria-invalid]="show(f.email())"
        />
        @if (show(f.email())) {
          <p class="error">{{ f.email().errors()[0].message }}</p>
        }
      </div>
      <div class="field">
        <label for="phone">Phone (optional)</label>
        <input id="phone" [formField]="f.phone" [attr.aria-invalid]="show(f.phone())" />
        @if (show(f.phone())) {
          <p class="error">{{ f.phone().errors()[0].message }}</p>
        }
      </div>
      <div class="field">
        <label for="role">Role</label>
        <select id="role" [formField]="f.role">
          @for (r of roles; track r) {
            <option [value]="r">{{ r }}</option>
          }
        </select>
      </div>
      <label class="check"><input type="checkbox" [formField]="f.favourite" /> Favourite</label>
      <button type="submit" [disabled]="f().submitting()">
        {{ f().submitting() ? 'Saving…' : 'Save contact' }}
      </button>
    </form>
  `,
})
export class ContactNew {
  roles = roles;
  private http = inject(HttpClient);
  private router = inject(Router);
  private favourites = inject(Favourites);

  model = signal(emptyContact());
  f = form(this.model, (p) => {
    required(p.name, { message: messages.nameRequired });
    minLength(p.name, 2, { message: messages.nameShort });
    required(p.email, { message: messages.emailRequired });
    email(p.email, { message: messages.emailInvalid });
    pattern(p.phone, PHONE_PATTERN, { message: messages.phoneInvalid });
  });

  show(field: { invalid(): boolean; touched(): boolean }) {
    return field.invalid() && field.touched();
  }

  save(event: Event) {
    event.preventDefault();
    submit(this.f, async () => {
      try {
        const contact = await firstValueFrom(
          this.http.post<Contact>('/api/contacts', this.model()),
        );
        this.favourites.refresh();
        await this.router.navigate(['/contacts', contact.id]);
        return undefined;
      } catch (e) {
        if (e instanceof HttpErrorResponse && e.status === 409) {
          // A server error, placed on the email field
          return { kind: 'taken', message: messages.emailTaken, fieldTree: this.f.email };
        }
        throw e;
      }
    });
  }
}
