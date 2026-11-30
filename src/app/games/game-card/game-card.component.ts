import { Component, input } from '@angular/core';
import { BoardGame } from '../board-game';

@Component({
  imports: [],
  selector: 'app-game-card',
  styleUrl: './game-card.component.scss',
  templateUrl: './game-card.component.html',
})
export class GameCardComponent {
  readonly game = input.required<BoardGame>();
}
