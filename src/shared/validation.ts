/**
 * Plain validation rules for the Contact form. Frameworks without built-in
 * validators (Vue, React, Svelte) call `validateContact`; the Angular demos
 * express the same rules with Angular's own validators.
 */
import type { ContactInput } from './contacts';

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^\+?[\d ]{7,}$/;

export const messages = {
  nameRequired: 'Name is required',
  nameShort: 'Name needs at least 2 characters',
  emailRequired: 'Email is required',
  emailInvalid: 'Enter a valid email',
  emailTaken: 'This email is already in your contacts',
  phoneInvalid: 'Digits, spaces and a leading + only',
};

export function validateContact(d: Pick<ContactInput, 'name' | 'email' | 'phone'>): ContactErrors {
  const errors: ContactErrors = {};
  if (!d.name.trim()) errors.name = messages.nameRequired;
  else if (d.name.trim().length < 2) errors.name = messages.nameShort;
  if (!d.email.trim()) errors.email = messages.emailRequired;
  else if (!EMAIL_PATTERN.test(d.email)) errors.email = messages.emailInvalid;
  if (d.phone && !PHONE_PATTERN.test(d.phone)) errors.phone = messages.phoneInvalid;
  return errors;
}

export const hasErrors = (e: ContactErrors) => Object.keys(e).length > 0;
