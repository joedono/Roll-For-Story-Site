import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CharacterBuilder } from '../../services/character-builder';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PlaysetsApi } from '../../services/playsets-api';
import { PlaysetMetaModel } from '../../models/playset-meta.model';
import { PlaysetModel } from '../../models/playset.model';
import { PastModel } from '../../models/past.model';
import { SkillModel } from '../../models/skill.model';
import { TroubleModel } from '../../models/trouble.model';
import { EdgeModel } from '../../models/edge.model';
import { GearModel } from '../../models/gear.model';
import { QualityModel } from '../../models/quality.model';
import { FormsModule } from '@angular/forms';
import { Stats } from '../_stats/stats';

@Component({
  imports: [ FormsModule, RouterLink, Stats ],
  selector: 'app-character-sheet',
  styleUrl: './character-sheet.less',
  templateUrl: './character-sheet.html',
})
export class CharacterSheet implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdRef = inject(ChangeDetectorRef);
  private playsetService = inject(PlaysetsApi);
  private builderService = inject(CharacterBuilder);

  private diceMaster: string[] = ["Fail", "Arm", "Leg", "Brain", "Face", "Epic"];

  printParams: any;
  characterData: string[] = [];
  playsetMeta: PlaysetMetaModel = new PlaysetMetaModel();
  playset: PlaysetModel = new PlaysetModel();

  playsetId: string = '';
  name: string = '';
  level: number = 0;
  focusStat: string = '';
  glossaryPath: string = '';

  armBonus: number = 0;
  legBonus: number = 0;
  brainBonus: number = 0;
  faceBonus: number = 0;

  strikes: number = 0;
  wounds: number = 0;

  characterConfigs: string = '';

  challengeStat: string = '';
  isFocusChallenge: boolean = false;
  diceOverride: string = '';
  rollResult: string = '';

  pasts: PastModel[] = [];
  skills: SkillModel[] = [];
  troubles: TroubleModel[] = [];
  edges: EdgeModel[] = [];
  gear: GearModel[] = [];

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.printParams = params;
      this.playsetId = params['playset'];
      this.name = params['name'];
      this.level = params['level'];
      this.focusStat = params['suit'];
      this.characterData = params['character'];

      this.builderService.setFocusStat(this.focusStat);
      this.builderService.setName(this.name);
      
      this.parseCharacterData();
    });
  }

  private parseCharacterData(): void {
    this.armBonus = 0;
    this.legBonus = 0;
    this.brainBonus = 0;
    this.faceBonus = 0;

    this.characterConfigs = '';
    this.pasts = [];
    this.skills = [];
    this.troubles = [];
    this.edges = [];
    this.gear = [];

    switch (this.focusStat) {
      case 'Arm':
        this.armBonus++;
        break;
      case 'Leg':
        this.legBonus++;
        break;
      case 'Brain':
        this.brainBonus++;
        break;
      case 'Face':
        this.faceBonus++;
        break;
    }

    this.characterData.forEach(data => {
      this.characterConfigs += data + '\n';
    });

    this.playsetService.getPlayset(this.playsetId).subscribe(playsetMeta => {
      this.playsetMeta = playsetMeta;
      this.builderService.setPlayset(this.playsetMeta).subscribe(_ =>{
        this.characterData.forEach(data => {
          let quality = this.builderService.getQuality(data);
          switch(quality.type) {
            case 'P':
              this.pasts.push(quality);
              this.addStatBonus(quality);
              break;
            case 'S':
              this.skills.push(quality);
              break;
            case 'T':
              this.troubles.push(quality);
              break;
            case 'E':
              this.edges.push(quality);
              break;
            case 'G':
              this.gear.push(quality);
              break;
          }
        });

        this.cdRef.detectChanges();
      });
    });
  }

  private addStatBonus(past: QualityModel): void {
    past.subQualities.forEach(subQuality => {
      if (subQuality.title == 'Stat') {
        let suits = subQuality.description.split(' ');
        suits.forEach(suit => {
          switch (suit) {
            case 'Arm':
              this.armBonus++;
              break;
            case 'Leg':
              this.legBonus++;
              break;
            case 'Brain':
              this.brainBonus++;
              break;
            case 'Face':
              this.faceBonus++;
              break;
          }
        });
      }
    });
  }

  setStrikes(strikes: number): void {
    this.strikes = strikes;
  }

  newScene(): void {
    this.strikes = 0;
  }

  setWounds(wounds: number): void {
    this.wounds = wounds;
  }

  resetStrikesAndWounds(): void {
    this.strikes = 0;
    this.wounds = 0;
  }

  refreshCharacterConfig(): void {
    let characterConfigs = this.characterConfigs.split('\n').filter(str => str);
    let queryParams = this.builderService.getCharacterQueryString();
    queryParams['character'] = characterConfigs;

    this.router.navigate(['character-sheet'], { queryParams: queryParams });
  }

  selectedChallengeStatEvent(stat: string): void {
    this.challengeStat = stat;
  }

  rollDice(): void {
    let numDice: number = 3;
    let rollResult: string[] = [];
    let successes: number = 0;

    if (this.diceOverride != '') {
      numDice = parseInt(this.diceOverride);
    } else {
      if (this.isFocusChallenge) {
        if (this.challengeStat == this.focusStat) {
          numDice++;
        }
      } else {
        switch (this.challengeStat) {
          case 'Arm':
            numDice += this.armBonus;
            break;
          case 'Leg':
            numDice += this.legBonus;
            break;
          case 'Brain':
            numDice += this.brainBonus;
            break;
          case 'Face':
            numDice += this.faceBonus;
            break;
        }
      }
    }

    numDice = Math.min(numDice, 6);

    for (var i = 0; i < numDice; i++) {
      var newDie: string = this.rollDie();
      if (newDie == 'Epic') {
        rollResult.push((i+1) + ' - ' + newDie + ' -> ');
      } else {
        rollResult.push((i+1) + ' - ' + newDie + '\n');
      }

      if (newDie == this.challengeStat || newDie == 'Epic') {
        successes++;
      }

      while (newDie == 'Epic') {
        newDie = this.rollDie();
        if (newDie == 'Epic') {
          rollResult.push(newDie + ' -> ');
        } else {
          rollResult.push(newDie + '\n');
        }

        if (newDie == this.challengeStat || newDie == 'Epic') {
          successes++;
        }
      }
    }

    this.rollResult = "Rolling " + numDice + " Dice\n" +
      successes + " Successes\n" +
      rollResult.join("");
    this.diceOverride = '';
  }

  private rollDie(): string {
    return this.diceMaster[Math.floor(Math.random() * this.diceMaster.length)];
  }

}
