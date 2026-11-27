<script lang="ts">
  import { enhance } from '$app/forms';
  import { page } from '$app/state';
  import '../../../shared/app.css';

  let { data, children } = $props();
  const current = (path: string) => (page.url.pathname === path ? 'page' : undefined);
</script>

<header>
  <span class="brand">Contacts · SvelteKit</span>
  <nav>
    <a href="/" aria-current={current('/')}>All</a>
    <a href="/contacts/new" aria-current={current('/contacts/new')}>Add</a>
    <a href="/settings" aria-current={current('/settings')}>Settings</a>
  </nav>
  <span>★ {data.favourites}</span>
  <!-- A form action: works without JavaScript, use:enhance avoids the full reload -->
  <form method="POST" action="/session?/toggle" use:enhance>
    <button>{data.signedIn ? 'Sign out' : 'Sign in'}</button>
  </form>
</header>
<main>
  {@render children()}
</main>
