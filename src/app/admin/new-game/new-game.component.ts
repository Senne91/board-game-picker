import { Component, computed, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, max, min, minLength, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { BoardGame, Complexity } from '../../games/board-game';
import { GameService } from '../../games/game.service';

const CATEGORIES = ['strategy', 'party', 'coop', 'family', 'card', 'abstract', 'dice'];

// Number fields are null while they are empty; the validators make sure they get filled in.
interface NewGameForm {
  name: string;
  description: string;
  minPlayers: number | null;
  maxPlayers: number | null;
  playTimeMinutes: number | null;
  year: number | null;
  complexity: Complexity;
  categories: string[];
}

@Component({
  imports: [FormField, FormRoot],
  selector: 'app-new-game',
  styleUrl: './new-game.component.scss',
  templateUrl: './new-game.component.html',
})
export class NewGameComponent {
  private readonly gameService = inject(GameService);
  private readonly router = inject(Router);
  private readonly currentYear = new Date().getFullYear();

  // The model: a plain signal with the values of the form.
  private readonly model = signal<NewGameForm>({
    name: '',
    description: '',
    minPlayers: 2,
    maxPlayers: 4,
    playTimeMinutes: 30,
    year: this.currentYear,
    complexity: 'medium',
    categories: [],
  });

  protected readonly gameForm = form(
    this.model,
    // The rules live here, not in the template.
    (schemaPath) => {
      required(schemaPath.name, { message: 'Enter a name.' });
      required(schemaPath.minPlayers, { message: 'Enter the minimum number of players.' });
      min(schemaPath.minPlayers, 1, { message: 'At least 1 player.' });
      required(schemaPath.maxPlayers, { message: 'Enter the maximum number of players.' });
      // Cross-field rule: the minimum for maxPlayers is the value of minPlayers.
      min(schemaPath.maxPlayers, ({ valueOf }) => valueOf(schemaPath.minPlayers) ?? 1, {
        message: 'Must be at least the minimum number of players.',
      });
      required(schemaPath.playTimeMinutes, { message: 'Enter the play time.' });
      min(schemaPath.playTimeMinutes, 1, { message: 'At least 1 minute.' });
      required(schemaPath.year, { message: 'Enter the year.' });
      min(schemaPath.year, 1900, { message: 'Not before 1900.' });
      max(schemaPath.year, this.currentYear, { message: 'Not in the future.' });
      minLength(schemaPath.categories, 1, { message: 'Pick at least one category.' });
    },
    {
      submission: {
        // Only runs when the form is valid. Angular shows the error we return on the form.
        action: async (field) => {
          // The validators guarantee that no number is null at this point.
          const newGame = field().value() as Omit<BoardGame, 'id'>;

          try {
            const game = await firstValueFrom(this.gameService.addGame(newGame));
            await this.router.navigate(['/games', game.id]);
            return undefined;
          } catch {
            return { kind: 'serverError', message: 'Could not save the game.' };
          }
        },
      },
    },
  );

  // Everything a checkbox needs, derived in one place instead of in the template.
  protected readonly categoryOptions = computed(() =>
    CATEGORIES.map((name) => ({
      name,
      checked: this.gameForm.categories().value().includes(name),
    })),
  );

  protected toggleCategory(name: string) {
    // A new array, just like the favorites.
    this.gameForm
      .categories()
      .value.update((categories) =>
        categories.includes(name)
          ? categories.filter((category) => category !== name)
          : [...categories, name],
      );
    this.gameForm.categories().markAsTouched();
  }
}
