import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import { startMockApi } from '../../shared/mocks';
import { createAppRouter } from './router';
import '../../shared/app.css';

// Mock the API before the router runs the first loaders
await startMockApi();
const router = createAppRouter();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
