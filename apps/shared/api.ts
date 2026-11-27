/** fetch-based client for the SPA apps (Vue, React). Angular uses HttpClient. */
import type { Contact, ContactInput } from './contacts';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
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

export const api = {
  list: (q = '', signal?: AbortSignal) =>
    request<Contact[]>(`/api/contacts?q=${encodeURIComponent(q)}`, { signal }),
  get: (id: number) => request<Contact>(`/api/contacts/${id}`),
  create: (input: ContactInput) =>
    request<Contact>('/api/contacts', { method: 'POST', body: JSON.stringify(input) }),
  update: (id: number, patch: Partial<ContactInput>) =>
    request<Contact>(`/api/contacts/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  remove: (id: number) => request<void>(`/api/contacts/${id}`, { method: 'DELETE' }),
};
