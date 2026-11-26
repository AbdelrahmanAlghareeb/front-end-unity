<script lang="ts">
  import { createForm } from 'felte';
  import { ApiError, createContact } from '../../../shared/api';
  import { emptyContact, roles, type Contact, type ContactInput } from '../../../shared/contacts';
  import { messages, validateContact } from '../../../shared/validation';

  let saved = $state<Contact | null>(null);

  // use:form reads values straight from the inputs by their `name`
  const { form, errors, touched, isSubmitting, reset } = createForm<ContactInput>({
    initialValues: emptyContact(),
    validate: (values) => validateContact(values),
    onSubmit: (values) => createContact(values),
    onSuccess: (contact) => {
      saved = contact as Contact;
      reset();
    },
    // Whatever this returns becomes the form's errors
    onError: (e) => {
      if (e instanceof ApiError && e.status === 409) return { email: messages.emailTaken };
      throw e;
    },
  });

  // Felte's stores hold string[] | null per field
  const show = (f: keyof ContactInput) => ($touched[f] && $errors[f]?.[0]) || undefined;
</script>

<form use:form novalidate>
  <div class="field">
    <label for="fe-name">Name</label>
    <input id="fe-name" name="name" aria-invalid={!!show('name')} />
    {#if show('name')}<p class="error">{show('name')}</p>{/if}
  </div>
  <div class="field">
    <label for="fe-email">Email</label>
    <input id="fe-email" name="email" type="email" aria-invalid={!!show('email')} />
    {#if show('email')}<p class="error">{show('email')}</p>{/if}
  </div>
  <div class="field">
    <label for="fe-phone">Phone (optional)</label>
    <input id="fe-phone" name="phone" aria-invalid={!!show('phone')} />
    {#if show('phone')}<p class="error">{show('phone')}</p>{/if}
  </div>
  <div class="field">
    <label for="fe-role">Role</label>
    <select id="fe-role" name="role">
      {#each roles as r (r)}<option value={r}>{r}</option>{/each}
    </select>
  </div>
  <label class="check"><input type="checkbox" name="favourite" /> Favourite</label>

  <button type="submit" disabled={$isSubmitting}>
    {$isSubmitting ? 'Saving…' : 'Save contact'}
  </button>
  {#if saved}<p class="result">Saved {saved.name} (id {saved.id})</p>{/if}
</form>
