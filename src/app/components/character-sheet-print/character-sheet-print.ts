import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CharacterBuilder } from '../../services/character-builder';
import { ActivatedRoute, Router } from '@angular/router';
import { PlaysetsApi } from '../../services/playsets-api';
import { PlaysetMetaModel } from '../../models/playset-meta.model';
import { PastModel } from '../../models/past.model';
import { SkillModel } from '../../models/skill.model';
import { TroubleModel } from '../../models/trouble.model';
import { EdgeModel } from '../../models/edge.model';
import { GearModel } from '../../models/gear.model';
import { QualityModel } from '../../models/quality.model';

@Component({
  imports: [],
  selector: 'app-character-sheet-print',
  styleUrl: './character-sheet-print.less',
  templateUrl: './character-sheet-print.html',
})
export class CharacterSheetPrint implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdRef = inject(ChangeDetectorRef);
  private playsetService = inject(PlaysetsApi);
  private builderService = inject(CharacterBuilder);

  playsetMeta: PlaysetMetaModel = new PlaysetMetaModel();

  playsetId: string = '';
  name: string = '';
  level: number = 0;
  coreSuit: string = '';

  characterConfigs: string = '';

  armBonus: number = 0;
  legBonus: number = 0;
  brainBonus: number = 0;
  faceBonus: number = 0;

  characterData: string[] = [];

  pasts: PastModel[] = [];
  skills: SkillModel[] = [];
  troubles: TroubleModel[] = [];
  edges: EdgeModel[] = [];
  gear: GearModel[] = [];

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.playsetId = params['playset'];
      this.name = params['name'];
      this.level = params['level'];
      this.coreSuit = params['suit'];
      this.characterData = params['character'];

      this.builderService.setFocusStat(this.coreSuit);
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

    switch (this.coreSuit) {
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
              this.addSuitBonus(quality);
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

  private addSuitBonus(backstory: QualityModel): void {
    backstory.subQualities.forEach(subQuality => {
      if (subQuality.title == 'Suits') {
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
}
