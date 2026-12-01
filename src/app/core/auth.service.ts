import { Service, signal } from '@angular/core';

// Fake login: just a switch. A real app would talk to a server here.
@Service()
export class AuthService {
  private readonly _isLoggedIn = signal(false);
  readonly isLoggedIn = this._isLoggedIn.asReadonly();

  toggle() {
    this._isLoggedIn.update((isLoggedIn) => !isLoggedIn);
  }
}
