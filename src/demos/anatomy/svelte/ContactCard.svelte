<script lang="ts">
  import type { Contact } from '../../../shared/contacts';

  // Input from the parent, plus a callback prop for events
  let {
    contact,
    onfavouritechange,
  }: { contact: Contact; onfavouritechange?: (value: boolean) => void } = $props();

  // Local state, starts from the prop
  let favourite = $state(contact.favourite);

  // Derived value
  let subtitle = $derived(`${contact.role} · ${contact.email}`);

  function toggle() {
    favourite = !favourite;
    onfavouritechange?.(favourite);
  }
</script>

<article class="card" class:favourite>
  <div>
    <h3>{contact.name}</h3>
    <p>{subtitle}</p>
  </div>
  <button type="button" onclick={toggle} aria-pressed={favourite}>
    {favourite ? '★ Favourite' : '☆ Add to favourites'}
  </button>
</article>

<style>
  h3 {
    text-transform: capitalize;
  }
</style>
