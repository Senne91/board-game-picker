import { Component, computed, inject, signal } from '@angular/core';
import { GameCardComponent } from '../game-card/game-card.component';
import { GameService } from '../game.service';
import { PlayerCountPickerComponent } from '../player-count-picker/player-count-picker.component';

@Component({
  imports: [GameCardComponent, PlayerCountPickerComponent],
  selector: 'app-game-list',
  styleUrl: './game-list.component.scss',
  templateUrl: './game-list.component.html',
})
export class GameListComponent {
  private readonly gameService = inject(GameService);

  protected readonly gamesResource = this.gameService.loadGames();

  // value() throws while the resource is in an error state, so check hasValue() first.
  protected readonly games = computed(() =>
    this.gamesResource.hasValue() ? this.gamesResource.value() : [],
  );

  protected readonly searchTerm = signal('');
  protected readonly playerCount = signal<number | null>(null);
  protected readonly maxPlayTime = signal<number | null>(null);
  protected readonly selectedCategory = signal<string | null>(null);

  // Recalculates automatically whenever one of the signals it reads changes.
  protected readonly filteredGames = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const players = this.playerCount();
    const maxTime = this.maxPlayTime();
    const category = this.selectedCategory();

    return this.games().filter(
      (game) =>
        game.name.toLowerCase().includes(term) &&
        (players === null || (game.minPlayers <= players && players <= game.maxPlayers)) &&
        (maxTime === null || game.playTimeMinutes <= maxTime) &&
        (category === null || game.categories.includes(category)),
    );
  });

  protected setMaxPlayTime(value: string) {
    // A <select> always gives a string: '' means "any".
    this.maxPlayTime.set(value === '' ? null : Number(value));
  }

  // Everything a card needs, derived in one place instead of in the template.
  protected readonly gameCards = computed(() =>
    this.filteredGames().map((game) => ({
      game,
      isFavorite: this.gameService.favoriteIds().includes(game.id),
    })),
  );

  protected toggleFavorite(id: string) {
    this.gameService.toggleFavorite(id);
  }
}
