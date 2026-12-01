import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { fakeBackendInterceptor } from './core/fake-backend-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding: route parameters like :id arrive as component inputs.
    provideRouter(routes, withComponentInputBinding()),
    // HttpClient works without this line; we need it to register the fake backend.
    provideHttpClient(withInterceptors([fakeBackendInterceptor])),
  ],
};
