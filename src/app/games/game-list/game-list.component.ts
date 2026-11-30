import { Component } from '@angular/core';
import { GameCardComponent } from '../game-card/game-card.component';
import { GAMES } from '../games.data';

@Component({
  imports: [GameCardComponent],
  selector: 'app-game-list',
  styleUrl: './game-list.component.scss',
  templateUrl: './game-list.component.html',
})
export class GameListComponent {
  protected readonly games = GAMES;
}
