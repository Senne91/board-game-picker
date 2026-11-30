import { Component } from '@angular/core';
import { GameListComponent } from './games/game-list/game-list.component';

@Component({
  imports: [GameListComponent],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}
