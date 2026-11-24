<script lang="ts">
  import type { Contact } from '../../../shared/contacts';

  let {
    contact, // data in
    selected = false,
    onpick, // "event" out = a function prop
  }: { contact: Contact; selected?: boolean; onpick: (id: number) => void } = $props();
</script>

<button type="button" aria-pressed={selected} onclick={() => onpick(contact.id)}>
  {selected ? '▶' : ''}
  {contact.name}
</button>
