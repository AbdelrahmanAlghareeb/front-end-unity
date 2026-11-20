import { Component, resource, signal } from '@angular/core';
import {
  FormField,
  email,
  form,
  minLength,
  pattern,
  required,
  submit,
  validateAsync,
} from '@angular/forms/signals';
import { ApiError, createContact, isEmailAvailable } from '../../../shared/api';
import { emptyContact, roles, type Contact } from '../../../shared/contacts';
import { PHONE_PATTERN, messages } from '../../../shared/validation';

@Component({
  selector: 'app-contact-form-signal',
  imports: [FormField],
  template: `
    <form (submit)="save($event)" novalidate>
      <div class="field">
        <label for="sf-name">Name</label>
        <input id="sf-name" [formField]="f.name" [attr.aria-invalid]="show(f.name())" />
        @if (show(f.name())) {
          <p class="error">{{ f.name().errors()[0].message }}</p>
        }
      </div>

      <div class="field">
        <label for="sf-email">Email</label>
        <input
          id="sf-email"
          type="email"
          [formField]="f.email"
          [attr.aria-invalid]="show(f.email())"
        />
        @if (f.email().pending()) {
          <p class="hint">Checking…</p>
        }
        @if (show(f.email())) {
          <p class="error">{{ f.email().errors()[0].message }}</p>
        }
      </div>

      <div class="field">
        <label for="sf-phone">Phone (optional)</label>
        <input id="sf-phone" [formField]="f.phone" [attr.aria-invalid]="show(f.phone())" />
        @if (show(f.phone())) {
          <p class="error">{{ f.phone().errors()[0].message }}</p>
        }
      </div>

      <div class="field">
        <label for="sf-role">Role</label>
        <select id="sf-role" [formField]="f.role">
          @for (r of roles; track r) {
            <option [value]="r">{{ r }}</option>
          }
        </select>
      </div>

      <label class="check"><input type="checkbox" [formField]="f.favourite" /> Favourite</label>

      <button type="submit" [disabled]="f().submitting()">
        {{ f().submitting() ? 'Saving…' : 'Save contact' }}
      </button>
      @if (saved(); as c) {
        <p class="result">Saved {{ c.name }} (id {{ c.id }})</p>
      }
    </form>
  `,
})
export class ContactFormSignal {
  roles = roles;

  // 1. The data is a plain signal
  model = signal(emptyContact());

  // 2. form() wraps it in a tree of fields; the schema function adds rules
  f = form(this.model, (p) => {
    required(p.name, { message: messages.nameRequired });
    minLength(p.name, 2, { message: messages.nameShort });
    required(p.email, { message: messages.emailRequired });
    email(p.email, { message: messages.emailInvalid });
    pattern(p.phone, PHONE_PATTERN, { message: messages.phoneInvalid });

    // Async rule backed by a resource; only runs when the sync rules pass
    validateAsync(p.email, {
      params: ({ value }) => value(),
      debounce: 400,
      factory: (email) =>
        resource({ params: email, loader: ({ params }) => isEmailAvailable(params) }),
      onSuccess: (available) =>
        available ? undefined : { kind: 'taken', message: messages.emailTaken },
      onError: () => undefined,
    });
  });

  saved = signal<Contact | null>(null);

  show(field: { invalid(): boolean; touched(): boolean; pending(): boolean }) {
    return field.invalid() && field.touched() && !field.pending();
  }

  save(event: Event) {
    event.preventDefault();
    this.saved.set(null);
    // submit() marks every field touched, runs the action only if valid,
    // and tracks submitting() for us. Returned errors land on the fields.
    submit(this.f, async () => {
      try {
        this.saved.set(await createContact(this.model()));
        this.f().reset(emptyContact());
        return undefined;
      } catch (e) {
        if (e instanceof ApiError && e.status === 409) {
          return { kind: 'taken', message: messages.emailTaken, fieldTree: this.f.email };
        }
        throw e;
      }
    });
  }
}
