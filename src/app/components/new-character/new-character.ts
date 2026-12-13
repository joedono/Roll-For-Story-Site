import { Component, inject, OnInit } from '@angular/core';
import { CharacterBuilder } from '../../services/character-builder';
import { Router } from '@angular/router';
import { Buttons } from '../_buttons/buttons';
import { FormsModule } from '@angular/forms';
import { Stats } from '../_stats/stats';

@Component({
  imports: [ FormsModule, Buttons, Stats ],
  selector: 'app-new-character',
  styleUrl: './new-character.less',
  templateUrl: './new-character.html',
})
export class NewCharacter implements OnInit {
  private router = inject(Router);
  private builderService = inject(CharacterBuilder);

  suit: string = '';
  level: number = 1;
  
  ngOnInit(): void {
    if (!this.builderService.hasPlayset()) {
      this.router.navigate(['']);
    }
  }

  selectedSuitEvent(suit: string): void {
    this.suit = suit;
  }

  continue(): void {
    if (this.suit == '') {
      alert('You must select a Core Suit');
    } else if (this.level <= 0 || this.level > 6) {
      alert('Starting Level must be between 1 and 6');
    } else {
      this.builderService.setCurrentLevel(1);
      this.builderService.setEndLevel(this.level);
      this.builderService.setFocusStat(this.suit);
      this.router.navigate(['card']);
    }
  }

  reset(): void {
    this.builderService.reset();
    this.router.navigate(['']);
  }
}
