import { Link, isRouteErrorResponse, useRouteError } from 'react-router';

export function ErrorPage() {
  const error = useRouteError();
  return (
    <main>
      <h1>{isRouteErrorResponse(error) ? error.status : 'Error'}</h1>
      <p>{isRouteErrorResponse(error) ? String(error.data) : (error as Error).message}</p>
      <Link to="/">Back to contacts</Link>
    </main>
  );
}
