import { create } from 'zustand';
import { seedContacts } from '../../../shared/contacts';

type FavouritesState = {
  ids: Set<number>;
  toggle: (id: number) => void;
};

/** A Zustand store: a hook you can call from any component, no provider. */
export const useFavourites = create<FavouritesState>()((set) => ({
  ids: new Set(seedContacts.filter((c) => c.favourite).map((c) => c.id)),
  toggle: (id) =>
    set((state) => {
      const ids = new Set(state.ids); // new object, like React state
      if (ids.has(id)) ids.delete(id);
      else ids.add(id);
      return { ids };
    }),
}));
