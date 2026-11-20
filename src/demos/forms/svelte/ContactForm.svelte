<script lang="ts">
  import { ApiError, createContact } from '../../../shared/api';
  import { emptyContact, roles, type Contact } from '../../../shared/contacts';
  import {
    hasErrors,
    messages,
    validateContact,
    type ContactErrors,
  } from '../../../shared/validation';

  // bind: writes straight into this deeply reactive object
  let form = $state(emptyContact());

  let touched = $state<Record<string, boolean>>({});
  let submitted = $state(false);
  let serverErrors = $state<ContactErrors>({});
  let saving = $state(false);
  let saved = $state<Contact | null>(null);

  let errors: ContactErrors = $derived({ ...validateContact(form), ...serverErrors });
  const show = (field: keyof ContactErrors) => (touched[field] || submitted) && errors[field];

  function touch(e: FocusEvent) {
    const name = (e.target as HTMLInputElement).name;
    if (name) touched[name] = true;
  }

  async function save(e: SubmitEvent) {
    e.preventDefault();
    submitted = true;
    if (hasErrors(errors)) return;
    saving = true;
    saved = null;
    try {
      saved = await createContact($state.snapshot(form));
      form = emptyContact();
      touched = {};
      submitted = false;
    } catch (err) {
      if (err instanceof ApiError && err.status === 409)
        serverErrors = { email: messages.emailTaken };
      else throw err;
    } finally {
      saving = false;
    }
  }
</script>

<form onsubmit={save} onfocusout={touch} novalidate>
  <div class="field">
    <label for="sv-name">Name</label>
    <input id="sv-name" name="name" bind:value={form.name} aria-invalid={!!show('name')} />
    {#if show('name')}<p class="error">{errors.name}</p>{/if}
  </div>

  <div class="field">
    <label for="sv-email">Email</label>
    <!-- A function binding: run extra code on every write -->
    <input
      id="sv-email"
      name="email"
      type="email"
      bind:value={() => form.email, (v) => ((form.email = v), (serverErrors = {}))}
      aria-invalid={!!show('email')}
    />
    {#if show('email')}<p class="error">{errors.email}</p>{/if}
  </div>

  <div class="field">
    <label for="sv-phone">Phone (optional)</label>
    <!-- A function binding that cleans the value as you type -->
    <input
      id="sv-phone"
      name="phone"
      bind:value={() => form.phone, (v) => (form.phone = v.replace(/[^\d+ ]/g, ''))}
      aria-invalid={!!show('phone')}
    />
    {#if show('phone')}<p class="error">{errors.phone}</p>{/if}
  </div>

  <div class="field">
    <label for="sv-role">Role</label>
    <select id="sv-role" name="role" bind:value={form.role}>
      {#each roles as r (r)}<option value={r}>{r}</option>{/each}
    </select>
  </div>

  <label class="check"><input type="checkbox" bind:checked={form.favourite} /> Favourite</label>

  <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save contact'}</button>
  {#if saved}<p class="result">Saved {saved.name} (id {saved.id})</p>{/if}
</form>
