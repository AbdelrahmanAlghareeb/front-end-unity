<script lang="ts">
  import { enhance } from '$app/forms';
  import { roles } from '../../../../../shared/contacts';

  // `form` is what the action returned (errors and the values to refill)
  let { form } = $props();
  let saving = $state(false);
  const errors = $derived(form?.errors ?? {});
</script>

<h1>Add contact</h1>
<form
  method="POST"
  novalidate
  use:enhance={() => {
    saving = true;
    return async ({ update }) => {
      await update({ reset: false });
      saving = false;
    };
  }}
>
  <div class="field">
    <label for="name">Name</label>
    <input id="name" name="name" value={form?.values?.name ?? ''} aria-invalid={!!errors.name} />
    {#if errors.name}<p class="error">{errors.name}</p>{/if}
  </div>
  <div class="field">
    <label for="email">Email</label>
    <input
      id="email"
      name="email"
      type="email"
      value={form?.values?.email ?? ''}
      aria-invalid={!!errors.email}
    />
    {#if errors.email}<p class="error">{errors.email}</p>{/if}
  </div>
  <div class="field">
    <label for="phone">Phone (optional)</label>
    <input
      id="phone"
      name="phone"
      value={form?.values?.phone ?? ''}
      aria-invalid={!!errors.phone}
    />
    {#if errors.phone}<p class="error">{errors.phone}</p>{/if}
  </div>
  <div class="field">
    <label for="role">Role</label>
    <select id="role" name="role" value={form?.values?.role ?? 'friend'}>
      {#each roles as r (r)}<option>{r}</option>{/each}
    </select>
  </div>
  <label class="check">
    <input type="checkbox" name="favourite" checked={form?.values?.favourite ?? false} /> Favourite
  </label>
  <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save contact'}</button>
</form>
