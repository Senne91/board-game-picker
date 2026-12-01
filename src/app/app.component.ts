import { Component, inject } from '@angular/core';
import { GameListComponent } from './games/game-list/game-list.component';
import { GameService } from './games/game.service';

@Component({
  imports: [GameListComponent],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  // The same GameService instance as in the game list, so the same favorites.
  protected readonly gameService = inject(GameService);
}
