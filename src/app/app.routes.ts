import { Routes } from '@angular/router';
import { adminGuard } from './core/admin-guard';
import { GameListComponent } from './games/game-list/game-list.component';

export const routes: Routes = [
  { path: '', component: GameListComponent },
  {
    path: 'games/:id',
    // Lazy: the code of the detail page is only downloaded when you open a game.
    loadComponent: () =>
      import('./games/game-detail/game-detail.component').then((m) => m.GameDetailComponent),
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./games/favorites/favorites.component').then((m) => m.FavoritesComponent),
  },
  {
    path: 'admin/new',
    loadComponent: () =>
      import('./admin/new-game/new-game.component').then((m) => m.NewGameComponent),
    // Only open the page when the guard says yes.
    canActivate: [adminGuard],
  },
  // Unknown URL? Back to the list.
  { path: '**', redirectTo: '' },
];
