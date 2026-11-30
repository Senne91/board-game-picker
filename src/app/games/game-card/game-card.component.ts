import { Component, input, output } from '@angular/core';
import { BoardGame } from '../board-game';

@Component({
  imports: [],
  selector: 'app-game-card',
  styleUrl: './game-card.component.scss',
  templateUrl: './game-card.component.html',
})
export class GameCardComponent {
  readonly game = input.required<BoardGame>();
  readonly isFavorite = input(false);

  // The card only reports the click; the parent decides what a favorite is.
  readonly favoriteToggle = output<void>();
}
