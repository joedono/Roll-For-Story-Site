import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-buttons',
  styleUrl: './buttons.less',
  templateUrl: './buttons.html',
})
export class Buttons {
  @Output() chooseEvent = new EventEmitter();
  @Output() resetEvent = new EventEmitter();

  choose() {
    this.chooseEvent.emit();
  }

  reset() {
    this.resetEvent.emit();
  }
}
