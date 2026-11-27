import { NavLink, Outlet, useLoaderData, useNavigation } from 'react-router';
import { api } from '../../../shared/api';
import { useSession } from '../session';

// Runs again after every action, so the count stays current
export async function rootLoader() {
  const contacts = await api.list();
  return { favourites: contacts.filter((c) => c.favourite).length };
}

export function Root() {
  const { favourites } = useLoaderData<typeof rootLoader>();
  const { signedIn, toggleSignIn } = useSession();
  const navigation = useNavigation();

  return (
    <>
      <header>
        <span className="brand">Contacts · React</span>
        <nav>
          <NavLink to="/" end>
            All
          </NavLink>
          <NavLink to="/contacts/new">Add</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
        <span>★ {favourites}</span>
        <button type="button" onClick={toggleSignIn}>
          {signedIn ? 'Sign out' : 'Sign in'}
        </button>
      </header>
      <main style={{ opacity: navigation.state === 'loading' ? 0.6 : 1 }}>
        <Outlet />
      </main>
    </>
  );
}
