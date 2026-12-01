import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BoardGame } from '../board-game';

@Component({
  imports: [RouterLink],
  selector: 'app-game-card',
  styleUrl: './game-card.component.scss',
  templateUrl: './game-card.component.html',
})
export class GameCardComponent {
  readonly game = input.required<BoardGame>();
  readonly isFavorite = input(false);

  // The card only reports the click; the parent decides what a favorite is.
  readonly favoriteToggle = output<void>();

  // This output sends a value: the category that was clicked.
  readonly categorySelect = output<string>();
}
