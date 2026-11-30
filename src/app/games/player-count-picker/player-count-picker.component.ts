import { Component, model } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-player-count-picker',
  styleUrl: './player-count-picker.component.scss',
  templateUrl: './player-count-picker.component.html',
})
export class PlayerCountPickerComponent {
  // null = "doesn't matter"
  readonly count = model<number | null>(null);

  protected readonly options = [1, 2, 3, 4, 5, 6, 7, 8];

  protected select(option: number) {
    // Clicking the selected number again clears the filter.
    this.count.update((current) => (current === option ? null : option));
  }
}
