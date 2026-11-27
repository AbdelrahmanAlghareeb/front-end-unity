import { createBrowserRouter } from 'react-router';
import { Root, rootLoader } from './routes/root';
import { ContactList, contactListAction, contactListLoader } from './routes/contact-list';
import { ContactDetail, contactDetailAction, contactDetailLoader } from './routes/contact-detail';
import { ContactNew, contactNewAction, contactNewLoader } from './routes/contact-new';
import { ErrorPage } from './routes/error-page';

// A function, not a constant: creating a data router starts its loaders at once,
// so main.tsx calls this only after the mock API is running.
export const createAppRouter = () =>
  createBrowserRouter([
    {
      path: '/',
      Component: Root,
      loader: rootLoader,
      ErrorBoundary: ErrorPage,
      children: [
        {
          index: true,
          Component: ContactList,
          loader: contactListLoader,
          action: contactListAction,
        },
        // `new` before `:id`, though React Router ranks static segments first anyway
        {
          path: 'contacts/new',
          Component: ContactNew,
          loader: contactNewLoader,
          action: contactNewAction,
        },
        {
          path: 'contacts/:id',
          Component: ContactDetail,
          loader: contactDetailLoader,
          action: contactDetailAction,
        },
        // Loaded only when visited: the module exports `Component`
        { path: 'settings', lazy: () => import('./routes/settings') },
        { path: '*', Component: () => <p>Page not found.</p> },
      ],
    },
  ]);
