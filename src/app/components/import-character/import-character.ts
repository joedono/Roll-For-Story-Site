import { Component, inject, OnInit } from '@angular/core';
import { CharacterBuilder } from '../../services/character-builder';
import { Router } from '@angular/router';
import { Buttons } from '../_buttons/buttons';
import { Stats } from '../_stats/stats';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [ FormsModule, Buttons, Stats ],
  selector: 'app-import-character',
  styleUrl: './import-character.less',
  templateUrl: './import-character.html',
})
export class ImportCharacter implements OnInit {
  private router = inject(Router);
  private builderService = inject(CharacterBuilder);

  name: string = '';
  suit: string = '';
  level: number = 1;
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
    if (this.name == ''){
      alert('You need a Name');
    } else if (this.level <= 0 || this.level > 7) {
      alert('Starting Level must be between 1 and 7');
    } else if (this.suit == '') {
      alert('You must select a Focus Stat');
    } else if (this.characterConfigs == '') {
      alert('You must import character config');
    } else {
      this.builderService.setName(this.name);
      this.builderService.setFocusStat(this.suit);
      this.builderService.setCurrentLevel(this.level);

      let characterConfigs = this.characterConfigs.split('\n').filter(str => str);
      let queryParams = this.builderService.getCharacterQueryString();
      queryParams['character'] = characterConfigs;

      this.router.navigate(['character-sheet'], { queryParams: queryParams });
    }
  }

  reset(): void {
    this.builderService.reset();
    this.router.navigate(['']);
  }
}
