<script lang="ts">
  import { getAccent } from './accent';

  // No prop: read what the nearest ancestor set
  const accent = getAccent();
</script>

<span class="badge" style:background={accent.color}>Ada Lovelace</span>

<style>
  .badge {
    padding: 0.2rem 0.6rem;
    border-radius: 999px;
    color: #fff;
  }
</style>
