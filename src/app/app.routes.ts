import { Routes } from '@angular/router';
import { GameListComponent } from './games/game-list/game-list.component';

export const routes: Routes = [
  { path: '', component: GameListComponent },
  {
    path: 'games/:id',
    // Lazy: the code of the detail page is only downloaded when you open a game.
    loadComponent: () =>
      import('./games/game-detail/game-detail.component').then((m) => m.GameDetailComponent),
  },
  // Unknown URL? Back to the list.
  { path: '**', redirectTo: '' },
];
