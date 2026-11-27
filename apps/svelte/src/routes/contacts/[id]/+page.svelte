<script lang="ts">
  import { enhance } from '$app/forms';

  let { data } = $props();
</script>

<h1>{data.contact.favourite ? '★ ' : ''}{data.contact.name}</h1>
<dl>
  <dt>Email</dt>
  <dd>{data.contact.email}</dd>
  <dt>Phone</dt>
  <dd>{data.contact.phone || '—'}</dd>
  <dt>Role</dt>
  <dd>{data.contact.role}</dd>
</dl>
<div class="toolbar">
  <a href="/">Back</a>
  <form
    method="POST"
    action="?/delete"
    use:enhance={({ cancel }) => {
      if (!confirm(`Delete ${data.contact.name}?`)) cancel();
    }}
  >
    <button>Delete</button>
  </form>
</div>
