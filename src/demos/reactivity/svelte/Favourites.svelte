<script lang="ts">
  import { seedContacts, type Contact } from '../../../shared/contacts';

  // State: $state makes arrays and objects deeply reactive
  let contacts = $state<Contact[]>(structuredClone(seedContacts));

  // Derived: an expression…
  let count = $derived(contacts.filter((c) => c.favourite).length);
  // …or a function body with $derived.by
  let names = $derived.by(() =>
    contacts
      .filter((c) => c.favourite)
      .map((c) => c.name.split(' ')[0])
      .sort()
      .join(', '),
  );

  function add() {
    const n = contacts.length + 1;
    // Mutating is fine: push() and property writes are tracked
    contacts.push({
      id: n + 100,
      name: `New Person ${n}`,
      email: '',
      phone: '',
      role: 'other',
      favourite: true,
      tags: [],
    });
  }
</script>

<p>{count} favourites: {names || 'none'}</p>
<ul class="plain">
  {#each contacts as c (c.id)}
    <li class="row">
      <button type="button" onclick={() => (c.favourite = !c.favourite)} aria-pressed={c.favourite}>
        {c.favourite ? '★' : '☆'}
      </button>
      {c.name}
    </li>
  {/each}
</ul>
<button type="button" onclick={add}>Add contact</button>
