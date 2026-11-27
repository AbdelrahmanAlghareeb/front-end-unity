<script setup lang="ts">
import { useFavourites } from './stores/favourites';
import { useSession } from './stores/session';

const session = useSession();
const favourites = useFavourites();
favourites.refresh();
</script>

<template>
  <header>
    <span class="brand">Contacts · Vue</span>
    <nav>
      <RouterLink to="/" exact-active-class="active">All</RouterLink>
      <RouterLink to="/contacts/new" active-class="active">Add</RouterLink>
      <RouterLink to="/settings" active-class="active">Settings</RouterLink>
    </nav>
    <span>★ {{ favourites.count }}</span>
    <button type="button" @click="session.signedIn = !session.signedIn">
      {{ session.signedIn ? 'Sign out' : 'Sign in' }}
    </button>
  </header>
  <main>
    <RouterView />
  </main>
</template>
