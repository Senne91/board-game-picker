import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GameService } from '../game.service';

@Component({
  imports: [RouterLink],
  selector: 'app-game-detail',
  styleUrl: './game-detail.component.scss',
  templateUrl: './game-detail.component.html',
})
export class GameDetailComponent {
  private readonly gameService = inject(GameService);

  // Filled by the router from /games/:id, thanks to withComponentInputBinding().
  readonly id = input.required<string>();

  protected readonly gameResource = this.gameService.loadGame(this.id);

  // value() throws while the resource is in an error state, so check hasValue() first.
  protected readonly game = computed(() =>
    this.gameResource.hasValue() ? this.gameResource.value() : undefined,
  );
}
