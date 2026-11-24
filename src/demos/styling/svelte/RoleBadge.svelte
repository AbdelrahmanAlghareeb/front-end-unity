<script lang="ts">
  import type { Role } from '../../../shared/contacts';

  let { role }: { role: Role } = $props();
  const colors: Record<Role, string> = {
    friend: '#2f9e44',
    family: '#e8590c',
    work: '#1971c2',
    other: '#868e96',
  };
</script>

<!-- style:--name sets a CSS variable on the element -->
<span class="badge" style:--accent={colors[role]}>{role}</span>

<!-- Scoped by default: Svelte adds a unique class to `.badge` -->
<style>
  .badge {
    padding: 0.15rem 0.6rem;
    border: 1px solid var(--accent);
    border-radius: 999px;
    color: var(--accent);
    font-weight: 600;
    text-transform: uppercase;
    font-size: 0.75rem;
  }
</style>
