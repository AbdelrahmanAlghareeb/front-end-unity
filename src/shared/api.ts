/**
 * Framework-neutral client for the fake Contacts API (src/shared/mocks).
 * Every demo uses these functions, so the only difference between the
 * four versions of a demo is the framework code.
 */
import type { Contact, ContactInput } from './contacts';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

const ready = async () => {
  if (typeof window === 'undefined') throw new Error('The mock API only runs in the browser');
  const { startMockApi } = await import('./mocks/browser');
  await startMockApi();
};

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  await ready();
  const res = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { message?: string };
    throw new ApiError(res.status, body.message ?? res.statusText);
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}

/** Search contacts. Pass an AbortSignal to cancel; `fail` makes the server answer 500. */
export const listContacts = (
  q = '',
  { signal, fail = false }: { signal?: AbortSignal; fail?: boolean } = {},
) =>
  request<Contact[]>(`/api/contacts?q=${encodeURIComponent(q)}${fail ? '&fail' : ''}`, { signal });

export const getContact = (id: number) => request<Contact>(`/api/contacts/${id}`);

/** Throws ApiError(409) when the email already exists. */
export const createContact = (input: ContactInput) =>
  request<Contact>('/api/contacts', {
    method: 'POST',
    body: JSON.stringify({ tags: [], ...input }),
  });

export const isEmailAvailable = async (email: string) =>
  (await request<{ available: boolean }>(`/api/email-available?email=${encodeURIComponent(email)}`))
    .available;
