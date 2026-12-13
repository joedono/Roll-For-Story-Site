import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-stats',
  styleUrl: './stats.less',
  templateUrl: './stats.html',
})
export class Stats {
  @Output() selectedSuitEvent = new EventEmitter<string>();
  selectedSuit: string;

  constructor() {
    this.selectedSuit = "";
  }

  onSuitSelect(suit: string): void {
    this.selectedSuit = suit;
    this.selectedSuitEvent.emit(suit);
  }
}
