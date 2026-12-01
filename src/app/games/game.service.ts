import { httpResource } from '@angular/common/http';
import { Service, Signal, signal } from '@angular/core';
import { BoardGame } from './board-game';

@Service()
export class GameService {
  // Writable inside the service, read-only for everyone else.
  private readonly _favoriteIds = signal<string[]>([]);
  readonly favoriteIds = this._favoriteIds.asReadonly();

  // Call this from a field initializer in a component: httpResource needs an injection context.
  loadGames() {
    return httpResource<BoardGame[]>(() => '/api/games');
  }

  // The id is a signal: when it changes, the resource fetches the new game.
  loadGame(id: Signal<string>) {
    return httpResource<BoardGame>(() => `/api/games/${id()}`);
  }

  toggleFavorite(id: string) {
    // Always return a new array: a mutated array is the same value for the signal.
    this._favoriteIds.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
  }
}
