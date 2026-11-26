<script setup lang="ts">
import { useForm } from 'vee-validate';
import { ref } from 'vue';
import { ApiError, createContact } from '../../../shared/api';
import { emptyContact, roles, type Contact, type ContactInput } from '../../../shared/contacts';
import { EMAIL_PATTERN, PHONE_PATTERN, messages } from '../../../shared/validation';

const saved = ref<Contact | null>(null);

// One rule function per field: return true or an error message
const { defineField, errors, handleSubmit, isSubmitting, resetForm, setFieldError } =
  useForm<ContactInput>({
    initialValues: emptyContact(),
    validationSchema: {
      name: (v: string) => (!v ? messages.nameRequired : v.length < 2 ? messages.nameShort : true),
      email: (v: string) =>
        !v ? messages.emailRequired : EMAIL_PATTERN.test(v) || messages.emailInvalid,
      phone: (v: string) => !v || PHONE_PATTERN.test(v) || messages.phoneInvalid,
    },
  });

// defineField gives a v-model ref plus attrs (blur handling etc.)
const [name, nameAttrs] = defineField('name');
const [email, emailAttrs] = defineField('email');
const [phone, phoneAttrs] = defineField('phone');
const [role] = defineField('role');
const [favourite] = defineField('favourite');

// handleSubmit validates first and only calls this when the form is valid
const save = handleSubmit(async (values) => {
  saved.value = null;
  try {
    saved.value = await createContact(values);
    resetForm();
  } catch (e) {
    if (e instanceof ApiError && e.status === 409) setFieldError('email', messages.emailTaken);
    else throw e;
  }
});
</script>

<template>
  <form novalidate @submit="save">
    <div class="field">
      <label for="vv-name">Name</label>
      <input id="vv-name" v-model="name" v-bind="nameAttrs" :aria-invalid="!!errors.name" />
      <p v-if="errors.name" class="error">{{ errors.name }}</p>
    </div>
    <div class="field">
      <label for="vv-email">Email</label>
      <input
        id="vv-email"
        type="email"
        v-model="email"
        v-bind="emailAttrs"
        :aria-invalid="!!errors.email"
      />
      <p v-if="errors.email" class="error">{{ errors.email }}</p>
    </div>
    <div class="field">
      <label for="vv-phone">Phone (optional)</label>
      <input id="vv-phone" v-model="phone" v-bind="phoneAttrs" :aria-invalid="!!errors.phone" />
      <p v-if="errors.phone" class="error">{{ errors.phone }}</p>
    </div>
    <div class="field">
      <label for="vv-role">Role</label>
      <select id="vv-role" v-model="role">
        <option v-for="r in roles" :key="r" :value="r">{{ r }}</option>
      </select>
    </div>
    <label class="check"><input type="checkbox" v-model="favourite" /> Favourite</label>

    <button type="submit" :disabled="isSubmitting">
      {{ isSubmitting ? 'Saving…' : 'Save contact' }}
    </button>
    <p v-if="saved" class="result">Saved {{ saved.name }} (id {{ saved.id }})</p>
  </form>
</template>
