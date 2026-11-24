<script lang="ts">
  import { seedContacts } from '../../../shared/contacts';
  import ContactList from './ContactList.svelte';

  const contacts = seedContacts.filter((c) => c.favourite);
</script>

<ContactList {contacts}>
  {#snippet header()}
    <strong>Favourites ({contacts.length})</strong>
  {/snippet}

  {#snippet item(contact)}
    ★ {contact.name} <small>{contact.email}</small>
  {/snippet}

  <button type="button">Add favourite</button>
</ContactList>
