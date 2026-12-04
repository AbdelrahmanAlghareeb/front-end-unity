import { render, screen } from '@testing-library/vue';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import ContactSearch from '../../src/demos/binding/vue/ContactSearch.vue';

it('filters contacts by name', async () => {
  const user = userEvent.setup();
  render(ContactSearch);

  await user.type(screen.getByLabelText('Search'), 'gr');

  expect(screen.getAllByRole('listitem')).toHaveLength(1);
});
