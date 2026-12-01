import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const adminGuard: CanActivateFn = () => {
  // Not logged in? Redirect to the game list instead of just blocking.
  return inject(AuthService).isLoggedIn() || inject(Router).createUrlTree(['/']);
};
