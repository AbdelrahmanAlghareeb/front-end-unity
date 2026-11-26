<script lang="ts">
  import { createForm } from '@tanstack/svelte-form';
  import { createContact, isEmailAvailable } from '../../../shared/api';
  import { emptyContact, roles, type Contact, type Role } from '../../../shared/contacts';
  import { contactSchema, fieldError } from '../../../shared/schema';
  import { messages } from '../../../shared/validation';

  let saved = $state<Contact | null>(null);

  // Options are passed as a function so they can read reactive state
  const form = createForm(() => ({
    defaultValues: emptyContact(),
    validators: {
      onChange: contactSchema, // a Standard Schema (Zod) validates the whole form
      onSubmitAsync: async ({ value }) =>
        (await isEmailAvailable(value.email))
          ? undefined
          : { fields: { email: messages.emailTaken } },
    },
    onSubmit: async ({ value, formApi }) => {
      saved = await createContact(value);
      formApi.reset();
    },
  }));
</script>

<form
  novalidate
  onsubmit={(e) => {
    e.preventDefault();
    form.handleSubmit();
  }}
>
  <form.Field name="name">
    {#snippet children(field)}
      <div class="field">
        <label for="ts-name">Name</label>
        <input
          id="ts-name"
          value={field.state.value}
          onblur={field.handleBlur}
          oninput={(e) => field.handleChange(e.currentTarget.value)}
          aria-invalid={!!fieldError(field.state.meta)}
        />
        {#if fieldError(field.state.meta)}<p class="error">{fieldError(field.state.meta)}</p>{/if}
      </div>
    {/snippet}
  </form.Field>

  <form.Field name="email">
    {#snippet children(field)}
      <div class="field">
        <label for="ts-email">Email</label>
        <input
          id="ts-email"
          type="email"
          value={field.state.value}
          onblur={field.handleBlur}
          oninput={(e) => field.handleChange(e.currentTarget.value)}
          aria-invalid={!!fieldError(field.state.meta)}
        />
        {#if fieldError(field.state.meta)}<p class="error">{fieldError(field.state.meta)}</p>{/if}
      </div>
    {/snippet}
  </form.Field>

  <form.Field name="phone">
    {#snippet children(field)}
      <div class="field">
        <label for="ts-phone">Phone (optional)</label>
        <input
          id="ts-phone"
          value={field.state.value}
          onblur={field.handleBlur}
          oninput={(e) => field.handleChange(e.currentTarget.value)}
          aria-invalid={!!fieldError(field.state.meta)}
        />
        {#if fieldError(field.state.meta)}<p class="error">{fieldError(field.state.meta)}</p>{/if}
      </div>
    {/snippet}
  </form.Field>

  <form.Field name="role">
    {#snippet children(field)}
      <div class="field">
        <label for="ts-role">Role</label>
        <select
          id="ts-role"
          value={field.state.value}
          onchange={(e) => field.handleChange(e.currentTarget.value as Role)}
        >
          {#each roles as r (r)}<option value={r}>{r}</option>{/each}
        </select>
      </div>
    {/snippet}
  </form.Field>

  <form.Field name="favourite">
    {#snippet children(field)}
      <label class="check">
        <input
          type="checkbox"
          checked={field.state.value}
          onchange={(e) => field.handleChange(e.currentTarget.checked)}
        />
        Favourite
      </label>
    {/snippet}
  </form.Field>

  <form.Subscribe selector={(s) => s.isSubmitting}>
    {#snippet children(isSubmitting)}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving…' : 'Save contact'}
      </button>
    {/snippet}
  </form.Subscribe>
  {#if saved}<p class="result">Saved {saved.name} (id {saved.id})</p>{/if}
</form>
