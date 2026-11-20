import { Component, inject, signal } from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
  type AbstractControl,
  type AsyncValidatorFn,
} from '@angular/forms';
import { ApiError, createContact, isEmailAvailable } from '../../../shared/api';
import { roles, type Contact, type Role } from '../../../shared/contacts';
import { PHONE_PATTERN, messages } from '../../../shared/validation';

/** Async validator: asks the server whether the email is free. */
const emailAvailable: AsyncValidatorFn = async (control) =>
  (await isEmailAvailable(control.value)) ? null : { taken: true };

@Component({
  selector: 'app-contact-form-reactive',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="save()" novalidate>
      <div class="field">
        <label for="rf-name">Name</label>
        <input id="rf-name" formControlName="name" [attr.aria-invalid]="show(form.controls.name)" />
        @if (show(form.controls.name)) {
          <p class="error">
            {{
              form.controls.name.hasError('required') ? messages.nameRequired : messages.nameShort
            }}
          </p>
        }
      </div>

      <div class="field">
        <label for="rf-email">Email</label>
        <input
          id="rf-email"
          type="email"
          formControlName="email"
          [attr.aria-invalid]="show(form.controls.email)"
        />
        @if (form.controls.email.pending) {
          <p class="hint">Checking…</p>
        }
        @if (show(form.controls.email)) {
          <p class="error">
            @if (form.controls.email.hasError('required')) {
              {{ messages.emailRequired }}
            } @else if (form.controls.email.hasError('taken')) {
              {{ messages.emailTaken }}
            } @else {
              {{ messages.emailInvalid }}
            }
          </p>
        }
      </div>

      <div class="field">
        <label for="rf-phone">Phone (optional)</label>
        <input
          id="rf-phone"
          formControlName="phone"
          [attr.aria-invalid]="show(form.controls.phone)"
        />
        @if (show(form.controls.phone)) {
          <p class="error">{{ messages.phoneInvalid }}</p>
        }
      </div>

      <div class="field">
        <label for="rf-role">Role</label>
        <select id="rf-role" formControlName="role">
          @for (r of roles; track r) {
            <option [value]="r">{{ r }}</option>
          }
        </select>
      </div>

      <label class="check"><input type="checkbox" formControlName="favourite" /> Favourite</label>

      <button type="submit" [disabled]="saving()">
        {{ saving() ? 'Saving…' : 'Save contact' }}
      </button>
      @if (saved(); as c) {
        <p class="result">Saved {{ c.name }} (id {{ c.id }})</p>
      }
    </form>
  `,
})
export class ContactFormReactive {
  roles = roles;
  messages = messages;

  // The form model lives in the class, fully typed
  form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: [
      '',
      {
        validators: [Validators.required, Validators.email],
        asyncValidators: [emailAvailable],
        updateOn: 'blur' as const, // check the server only when leaving the field
      },
    ],
    phone: ['', Validators.pattern(PHONE_PATTERN)],
    role: ['friend' as Role],
    favourite: [false],
  });

  saving = signal(false);
  saved = signal<Contact | null>(null);
  submitted = signal(false);

  show(control: AbstractControl) {
    return control.invalid && !control.pending && (control.touched || this.submitted());
  }

  async save() {
    this.submitted.set(true);
    if (this.form.invalid || this.form.pending) return;
    this.saving.set(true);
    this.saved.set(null);
    try {
      // getRawValue() is typed: { name: string; email: string; …; role: Role; favourite: boolean }
      this.saved.set(await createContact(this.form.getRawValue()));
      this.form.reset();
      this.submitted.set(false);
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) {
        this.form.controls.email.setErrors({ taken: true });
      } else throw e;
    } finally {
      this.saving.set(false);
    }
  }
}
