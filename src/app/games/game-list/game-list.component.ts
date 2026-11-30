import { Component, computed, signal } from '@angular/core';
import { GameCardComponent } from '../game-card/game-card.component';
import { GAMES } from '../games.data';
import { PlayerCountPickerComponent } from '../player-count-picker/player-count-picker.component';

@Component({
  imports: [GameCardComponent, PlayerCountPickerComponent],
  selector: 'app-game-list',
  styleUrl: './game-list.component.scss',
  templateUrl: './game-list.component.html',
})
export class GameListComponent {
  protected readonly games = GAMES;

  protected readonly searchTerm = signal('');
  protected readonly playerCount = signal<number | null>(null);
  protected readonly maxPlayTime = signal<number | null>(null);

  // Recalculates automatically whenever one of the signals it reads changes.
  protected readonly filteredGames = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const players = this.playerCount();
    const maxTime = this.maxPlayTime();

    return this.games.filter(
      (game) =>
        game.name.toLowerCase().includes(term) &&
        (players === null || (game.minPlayers <= players && players <= game.maxPlayers)) &&
        (maxTime === null || game.playTimeMinutes <= maxTime),
    );
  });

  protected setMaxPlayTime(value: string) {
    // A <select> always gives a string: '' means "any".
    this.maxPlayTime.set(value === '' ? null : Number(value));
  }

  protected readonly favoriteIds = signal<string[]>([]);

  // Everything a card needs, derived in one place instead of in the template.
  protected readonly gameCards = computed(() =>
    this.filteredGames().map((game) => ({
      game,
      isFavorite: this.favoriteIds().includes(game.id),
    })),
  );

  protected toggleFavorite(id: string) {
    // Always return a new array: a mutated array is the same value for the signal.
    this.favoriteIds.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
  }
}
