import { Component, inject, OnInit } from '@angular/core';
import { CharacterBuilder } from '../../services/character-builder';
import { Router } from '@angular/router';
import { QualityModel } from '../../models/quality.model';
import { Buttons } from '../_buttons/buttons';

@Component({
  imports: [ Buttons ],
  selector: 'app-quality',
  styleUrl: './quality.less',
  templateUrl: './quality.html',
})
export class Quality implements OnInit {
  private router = inject(Router);
  private builderService = inject(CharacterBuilder);

  currentCard: string = '';
  currentLevel: number = 0;
  currentQualityType: string = '';
  title: string = '';
  qualities: QualityModel[] = [];
  selectedQuality!: QualityModel;

  ngOnInit(): void {
    if (!this.builderService.hasPlayset()) {
      this.router.navigate(['']);
      return;
    }

    this.currentCard = this.builderService.getCurrentCard();
    this.currentLevel = this.builderService.getCurrentLevel();
    this.currentQualityType = this.builderService.getCurrentQualityType();
    this.title = 'Pick a ' + this.currentQualityType;
    this.qualities = this.builderService.getCurrentQualities();
  }

  selectQuality(quality: QualityModel): void {
    this.selectedQuality = quality;
  }

  continue(): void {
    if (this.selectedQuality) {
      this.builderService.addQuality(this.selectedQuality);
      let next = this.builderService.getNextCardQualityRoute();
      this.router.navigate([next]);
    } else {
      alert('You must select a Quality');
    }
  }

  reset(): void {
    this.builderService.reset();
    this.router.navigate(['']);
  }
}
