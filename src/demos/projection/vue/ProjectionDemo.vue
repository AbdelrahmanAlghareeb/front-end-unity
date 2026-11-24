<script setup lang="ts">
import { seedContacts } from '../../../shared/contacts';
import ContactList from './ContactList.vue';

const contacts = seedContacts.filter((c) => c.favourite);
</script>

<template>
  <ContactList :contacts="contacts">
    <template #header>
      <strong>Favourites ({{ contacts.length }})</strong>
    </template>

    <template #item="{ contact }">
      ★ {{ contact.name }} <small>{{ contact.email }}</small>
    </template>

    <button type="button">Add favourite</button>
  </ContactList>
</template>
