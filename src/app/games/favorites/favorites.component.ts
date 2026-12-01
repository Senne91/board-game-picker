import { Component, computed, inject } from '@angular/core';
import { GameCardComponent } from '../game-card/game-card.component';
import { GameService } from '../game.service';

@Component({
  imports: [GameCardComponent],
  selector: 'app-favorites',
  styleUrl: './favorites.component.scss',
  templateUrl: './favorites.component.html',
})
export class FavoritesComponent {
  private readonly gameService = inject(GameService);

  protected readonly gamesResource = this.gameService.loadGames();

  // Only the games whose id is in the favorites of the (shared) GameService.
  protected readonly favoriteGames = computed(() => {
    const games = this.gamesResource.hasValue() ? this.gamesResource.value() : [];
    const favoriteIds = this.gameService.favoriteIds();

    return games.filter((game) => favoriteIds.includes(game.id));
  });

  protected removeFavorite(id: string) {
    this.gameService.toggleFavorite(id);
  }
}
