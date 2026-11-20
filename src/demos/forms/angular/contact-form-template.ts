import { Component, signal } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { ApiError, createContact } from '../../../shared/api';
import { emptyContact, roles, type Contact } from '../../../shared/contacts';
import { PHONE_PATTERN, messages } from '../../../shared/validation';

@Component({
  selector: 'app-contact-form-template',
  imports: [FormsModule],
  template: `
    <form #f="ngForm" (ngSubmit)="save(f)" novalidate>
      <div class="field">
        <label for="td-name">Name</label>
        <input
          id="td-name"
          name="name"
          [(ngModel)]="model.name"
          #name="ngModel"
          required
          minlength="2"
          [attr.aria-invalid]="show(name, f)"
        />
        @if (show(name, f)) {
          <p class="error">
            {{ name.hasError('required') ? messages.nameRequired : messages.nameShort }}
          </p>
        }
      </div>

      <div class="field">
        <label for="td-email">Email</label>
        <input
          id="td-email"
          name="email"
          type="email"
          [(ngModel)]="model.email"
          #email="ngModel"
          required
          email
          [attr.aria-invalid]="show(email, f)"
        />
        @if (show(email, f)) {
          <p class="error">
            @if (email.hasError('required')) {
              {{ messages.emailRequired }}
            } @else if (email.hasError('taken')) {
              {{ messages.emailTaken }}
            } @else {
              {{ messages.emailInvalid }}
            }
          </p>
        }
      </div>

      <div class="field">
        <label for="td-phone">Phone (optional)</label>
        <input
          id="td-phone"
          name="phone"
          [(ngModel)]="model.phone"
          #phone="ngModel"
          [pattern]="phonePattern"
          [attr.aria-invalid]="show(phone, f)"
        />
        @if (show(phone, f)) {
          <p class="error">{{ messages.phoneInvalid }}</p>
        }
      </div>

      <div class="field">
        <label for="td-role">Role</label>
        <select id="td-role" name="role" [(ngModel)]="model.role">
          @for (r of roles; track r) {
            <option [value]="r">{{ r }}</option>
          }
        </select>
      </div>

      <label class="check">
        <input type="checkbox" name="favourite" [(ngModel)]="model.favourite" /> Favourite
      </label>

      <button type="submit" [disabled]="saving()">
        {{ saving() ? 'Saving…' : 'Save contact' }}
      </button>
      @if (saved(); as c) {
        <p class="result">Saved {{ c.name }} (id {{ c.id }})</p>
      }
    </form>
  `,
})
export class ContactFormTemplate {
  roles = roles;
  messages = messages;
  phonePattern = PHONE_PATTERN;

  // ngModel writes straight into this plain object
  model = emptyContact();

  saving = signal(false);
  saved = signal<Contact | null>(null);

  show(control: NgModel, form: NgForm) {
    return !!control.invalid && (!!control.touched || form.submitted);
  }

  async save(form: NgForm) {
    if (form.invalid) return;
    this.saving.set(true);
    this.saved.set(null);
    try {
      this.saved.set(await createContact(this.model));
      form.resetForm(emptyContact());
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) {
        form.controls['email']?.setErrors({ taken: true });
      } else throw e;
    } finally {
      this.saving.set(false);
    }
  }
}
