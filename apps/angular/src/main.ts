import { bootstrapApplication } from '@angular/platform-browser';
import { startMockApi } from '../../shared/mocks';
import { App } from './app/app';
import { appConfig } from './app/app.config';

// Mock the API first, then start Angular
startMockApi()
  .then(() => bootstrapApplication(App, appConfig))
  .catch((err) => console.error(err));
