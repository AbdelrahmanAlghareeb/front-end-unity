<script lang="ts">
  import { roles } from '../../../shared/contacts';
  import RoleBadge from './RoleBadge.svelte';
</script>

<div class="row">
  {#each roles as r (r)}<RoleBadge role={r} />{/each}
</div>
<p><span class="badge">Not styled: the badge styles stayed inside RoleBadge</span></p>
