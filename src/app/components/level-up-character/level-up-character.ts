import { Component, inject, OnInit } from '@angular/core';
import { CharacterBuilder } from '../../services/character-builder';
import { Router } from '@angular/router';
import { Stats } from '../_stats/stats';
import { Buttons } from '../_buttons/buttons';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [ FormsModule, Buttons, Stats ],
  selector: 'app-level-up-character',
  styleUrl: './level-up-character.less',
  templateUrl: './level-up-character.html',
})
export class LevelUpCharacter implements OnInit{
  private router = inject(Router);
  private builderService = inject(CharacterBuilder);

  currentLevel: number = 1;
  desiredLevel: number = 7;
  suit: string = '';
  characterConfigs: string = '';

  ngOnInit(): void {
    if (!this.builderService.hasPlayset()) {
      this.router.navigate(['']);
    }
  }

  selectedSuitEvent(suit: string): void {
    this.suit = suit;
  }

  continue(): void {
    if (this.currentLevel <= 0 || this.currentLevel > 7) {
      alert('Current Level must be between 1 and 7');
    } else if (this.desiredLevel <= 0 || this.desiredLevel > 7) {
      alert('Desired Level must be between 1 and 7');
    } else if (this.currentLevel >= this.desiredLevel) {
      alert('Desired Level must be greater than Current Level');
    } else if (this.suit == '') {
      alert('You must select a Core Suit');
    } else if (this.characterConfigs == '') {
      alert('You must import character config');
    } else {
      this.builderService.setCurrentLevel(this.currentLevel + 1);
      this.builderService.setEndLevel(this.desiredLevel);
      this.builderService.setFocusStat(this.suit);

      let characterConfigs = this.characterConfigs.split('\n').filter(str => str);
      this.builderService.addQualities(characterConfigs);

      this.router.navigate(['card']);
    }
  }

  reset(): void {
    this.builderService.reset();
    this.router.navigate(['']);
  }
}
