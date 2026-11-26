import { Component, signal } from '@angular/core';
import { TanStackField, injectForm, injectStore } from '@tanstack/angular-form';
import { createContact, isEmailAvailable } from '../../../shared/api';
import { emptyContact, roles, type Contact } from '../../../shared/contacts';
import { contactSchema, fieldError } from '../../../shared/schema';
import { messages } from '../../../shared/validation';

@Component({
  selector: 'app-tanstack-form',
  imports: [TanStackField],
  template: `
    <form (submit)="save($event)" novalidate>
      <ng-container [tanstackField]="form" name="name" #name="field">
        <div class="field">
          <label for="ta-name">Name</label>
          <input
            id="ta-name"
            [value]="name.api.state.value"
            (blur)="name.api.handleBlur()"
            (input)="name.api.handleChange(text($event))"
            [attr.aria-invalid]="!!fieldError(name.api.state.meta)"
          />
          @if (fieldError(name.api.state.meta); as e) {
            <p class="error">{{ e }}</p>
          }
        </div>
      </ng-container>

      <ng-container [tanstackField]="form" name="email" #email="field">
        <div class="field">
          <label for="ta-email">Email</label>
          <input
            id="ta-email"
            type="email"
            [value]="email.api.state.value"
            (blur)="email.api.handleBlur()"
            (input)="email.api.handleChange(text($event))"
            [attr.aria-invalid]="!!fieldError(email.api.state.meta)"
          />
          @if (fieldError(email.api.state.meta); as e) {
            <p class="error">{{ e }}</p>
          }
        </div>
      </ng-container>

      <ng-container [tanstackField]="form" name="phone" #phone="field">
        <div class="field">
          <label for="ta-phone">Phone (optional)</label>
          <input
            id="ta-phone"
            [value]="phone.api.state.value"
            (blur)="phone.api.handleBlur()"
            (input)="phone.api.handleChange(text($event))"
            [attr.aria-invalid]="!!fieldError(phone.api.state.meta)"
          />
          @if (fieldError(phone.api.state.meta); as e) {
            <p class="error">{{ e }}</p>
          }
        </div>
      </ng-container>

      <ng-container [tanstackField]="form" name="role" #role="field">
        <div class="field">
          <label for="ta-role">Role</label>
          <select
            id="ta-role"
            [value]="role.api.state.value"
            (change)="role.api.handleChange($any(text($event)))"
          >
            @for (r of roles; track r) {
              <option [value]="r">{{ r }}</option>
            }
          </select>
        </div>
      </ng-container>

      <ng-container [tanstackField]="form" name="favourite" #favourite="field">
        <label class="check">
          <input
            type="checkbox"
            [checked]="favourite.api.state.value"
            (change)="favourite.api.handleChange($any($event.target).checked)"
          />
          Favourite
        </label>
      </ng-container>

      <button type="submit" [disabled]="isSubmitting()">
        {{ isSubmitting() ? 'Saving…' : 'Save contact' }}
      </button>
      @if (saved(); as c) {
        <p class="result">Saved {{ c.name }} (id {{ c.id }})</p>
      }
    </form>
  `,
})
export class TanStackFormDemo {
  roles = roles;
  fieldError = fieldError;
  saved = signal<Contact | null>(null);

  form = injectForm({
    defaultValues: emptyContact(),
    validators: {
      onChange: contactSchema, // a Standard Schema (Zod) validates the whole form
      onSubmitAsync: async ({ value }) =>
        (await isEmailAvailable(value.email))
          ? undefined
          : { fields: { email: messages.emailTaken } },
    },
    onSubmit: async ({ value, formApi }) => {
      this.saved.set(await createContact(value));
      formApi.reset();
    },
  });

  // A signal that follows one value in the form's store
  isSubmitting = injectStore(this.form, (s) => s.isSubmitting);

  text(event: Event) {
    return (event.target as HTMLInputElement).value;
  }

  save(event: Event) {
    event.preventDefault();
    this.form.handleSubmit();
  }
}
