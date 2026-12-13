import { inject, Service } from '@angular/core';
import { PlaysetMetaModel } from '../models/playset-meta.model';
import { map, Observable, of, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { PlaysetModel } from '../models/playset.model';
import { QualityModel } from '../models/quality.model';
import { parse } from 'yaml';
import { CardModel } from '../models/card.model';
import { PastModel } from '../models/past.model';
import { GearModel } from '../models/gear.model';
import { SkillModel } from '../models/skill.model';
import { TroubleModel } from '../models/trouble.model';
import { EdgeModel } from '../models/edge.model';

@Service()
export class CharacterBuilder {

  cards: string[] = [
    'Apple', 'Bubble', 'Castle', 'Cat', 'Clock',
    'Door', 'Drum', 'Flame', 'Gem', 'Hammer',
    'Helmet', 'Leaf', 'Pillow', 'Rainbow', 'Raven',
    'Ship', 'Spark', 'Star', 'Sun', 'Sword'
  ]

  private playsetMeta: PlaysetMetaModel = new PlaysetMetaModel();
  private playsetDataUrl: string = '';
  private playset!: PlaysetModel;
  private focusStat: string | undefined;
  private currentLevel: number = 1;
  private endLevel: number = 0;
  private currentCard: string = '';
  private qualities: QualityModel[] = [];
  private name: string = '';

  private http = inject(HttpClient);

  getCards(): string[] {
    return this.cards;
  }

  setPlayset(playset: PlaysetMetaModel): Observable<any> {
    this.playsetMeta = playset;
    this.playsetDataUrl = playset.file;

    return this.initPlaysetData();
  }

  hasPlayset(): boolean {
    return this.playsetMeta.name != '';
  }

  private initPlaysetData(): Observable<any> {
    return this.http.get(this.playsetDataUrl, {
      observe: 'body',
      responseType: 'text'
    }).pipe(
      map(yamlString => parse(yamlString)),
      tap(yaml => this.convertPlayset(yaml))
    );
  }

  private convertPlayset(yaml: any): void {
    this.playset = new PlaysetModel();
    this.playset.name = this.playsetMeta.name;

    for (let i in this.cards) {
      this.playset.cards.push(this.convertCard(this.cards[i], yaml[this.cards[i]]));
    }
  }

  private convertCard(title: string, yaml: any): CardModel {
    let card = new CardModel();

    card.title = title;
    card.pasts = yaml.Past as PastModel[];
    card.skills = yaml.Skill as SkillModel[];
    card.troubles = yaml.Trouble as TroubleModel[];
    card.edges = yaml.Edge as EdgeModel[];
    card.gears = yaml.Gear as GearModel[];

    card.pasts.forEach(past => {
      past.card = card.title;
      past.type = 'P';
      past.subQualities = past.subQualities.filter(q => {
        return q.title != "Storyteller";
      });
    });
    card.skills.forEach(skill => {
      skill.card = card.title;
      skill.type = 'S';
      skill.subQualities = skill.subQualities.filter(q => {
        return q.title != "Storyteller";
      });
    });
    card.troubles.forEach(trouble => {
      trouble.card = card.title;
      trouble.type = 'T';
      trouble.subQualities = trouble.subQualities.filter(q => {
        return q.title != "Storyteller";
      });
    });
    card.edges.forEach(edge => {
      edge.card = card.title;
      edge.type = 'E';
      edge.subQualities = edge.subQualities.filter(q => {
        return q.title != "Storyteller";
      });
    });
    card.gears.forEach(gear => {
      gear.card = card.title;
      gear.type = 'G';
      gear.subQualities = gear.subQualities.filter(q => {
        return q.title != "Storyteller";
      });
    });

    return card;
  }

  setCurrentLevel(level: number): void {
    let currentLevel: number = level;

    // Add 1 to account for picking both a Skill and a Trouble at level 5
    if (level >= 5) {
      currentLevel++;
    }

    // Add 3 to account for picking a Past, Skill, Trouble, and Gear at level 1
    if (level > 1) {
      currentLevel += 3;
    }

    this.currentLevel = currentLevel;
  }

  getCurrentLevel(): number {
    if (this.currentLevel <= 4) {
      return 1;
    } else if (this.currentLevel <= 8) {
      return this.currentLevel - 3;
    } else {
      return this.currentLevel - 4;
    }
  }

  setEndLevel(level: number): void {
    // Add 1 to account for picking both a Skill and a Trouble at level 5
    if (level >= 5) {
      level += 1;
    }

    // Add 3 to account for picking a Past, Skill, Trouble, and Gear at level 1
    level += 3;
    this.endLevel = level;
  }

  setFocusStat(suit: string): void {
    this.focusStat = suit;
  }

  getCurrentCard(): string {
    return this.currentCard;
  }

  setCurrentCard(card: string): void {
    this.currentCard = card;
  }

  getCurrentQualityType(): string {
    switch(this.currentLevel) {
      case 1:
      case 5:
      case 7:
        return "Past";
      case 2:
      case 6:
      case 8:
        return "Skill";
      case 3:
        return "Trouble";
      case 9:
        return "Edge";
      case 4:
        return "Gear";
    }

    return '';
  }

  getCurrentQualities(): QualityModel[] {
    let cardIndex = this.cards.indexOf(this.currentCard);
    switch(this.currentLevel) {
      case 1:
      case 5:
      case 7:
        return this.playset.cards[cardIndex].pasts;
      case 2:
      case 6:
      case 8:
        return this.playset.cards[cardIndex].skills;
      case 3:
        return this.playset.cards[cardIndex].troubles;
      case 9:
        return this.playset.cards[cardIndex].edges;
      case 4:
        return this.playset.cards[cardIndex].gears;
    }

    return [];
  }

  addQuality(quality: QualityModel): void {
    this.qualities.push(quality);
    this.currentLevel++;
  }

  addQualities(qualityKeys: string[]): void {
    qualityKeys.forEach(key => {
      this.qualities.push(this.getQuality(key));
    });
  }

  getQuality(key: string): QualityModel {
    let splitKey = key.split('-');
    let qualityCardTitle = splitKey[0];
    let qualityType = splitKey[1];
    let qualityId = parseInt(splitKey[2]);
    let card: CardModel = new CardModel();

    this.playset.cards.forEach(cardLocal => {
      if (cardLocal.title == qualityCardTitle) {
        card = cardLocal;
      }
    });

    let qualityResult: QualityModel = new PastModel();

    switch(qualityType) {
      case 'P':
        card.pasts.forEach(quality => {
          if (quality.id == qualityId){
            qualityResult = quality;
          }
        });
        break;
      case 'S':
        card.skills.forEach(quality => {
          if (quality.id == qualityId){
            qualityResult = quality;
          }
        });
        break;
      case 'T':
        card.troubles.forEach(quality => {
          if (quality.id == qualityId){
            qualityResult = quality;
          }
        });
        break;
      case 'E':
        card.edges.forEach(quality => {
          if (quality.id == qualityId){
            qualityResult = quality;
          }
        });
        break;
      case 'G':
        card.gears.forEach(quality => {
          if (quality.id == qualityId){
            qualityResult = quality;
          }
        });
        break;
    }

    return qualityResult;
  }

  getNextCardQualityRoute(): string {
    if (this.currentLevel > this.endLevel) {
      return 'name';
    }

    return 'card';
  }

  getName(): string {
    return this.name;
  }

  setName(name: string): void {
    this.name = name;
  }

  getCharacterQueryString(): any {
    this.currentLevel--;
    let queryParams = {
      playset: this.playsetMeta.folder,
      name: this.name,
      level: this.getCurrentLevel(),
      suit: this.focusStat,
      character: Array<string>()
    };

    this.qualities.forEach(quality => {
      let qualityStr = quality.card + "-" + quality.type + "-" + quality.id;
      queryParams.character.push(qualityStr);
    });

    return queryParams;
  }

  reset(): void {
    this.playsetMeta = new PlaysetMetaModel();
    this.playsetDataUrl = '';
    this.playset = new PlaysetModel();
    this.focusStat = undefined;
    this.currentLevel = 1;
    this.endLevel = 0;
    this.currentCard = '';
    this.qualities = [];
    this.name = '';
  }

}
