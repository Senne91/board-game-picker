import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { fakeBackendInterceptor } from './core/fake-backend-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // HttpClient works without this line; we need it to register the fake backend.
    provideHttpClient(withInterceptors([fakeBackendInterceptor])),
  ],
};
