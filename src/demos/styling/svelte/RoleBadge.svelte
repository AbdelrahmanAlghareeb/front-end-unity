<script lang="ts">
  import type { Role } from '../../../shared/contacts';

  let { role }: { role: Role } = $props();
  const colors: Record<Role, string> = {
    friend: '#237032',
    family: '#c2410c',
    work: '#1971c2',
    other: '#5c636a',
  };
</script>

<!-- style:--name sets a CSS variable on the element -->
<span class="badge" style:--accent={colors[role]}>{role}</span>

<!-- Scoped by default: Svelte adds a unique class to `.badge` -->
<style>
  .badge {
    padding: 0.15rem 0.6rem;
    border-radius: 999px;
    background: var(--accent);
    color: #fff; /* every role colour has ≥ 5:1 contrast with white */
    font-weight: 600;
    text-transform: uppercase;
    font-size: 0.75rem;
  }
</style>
