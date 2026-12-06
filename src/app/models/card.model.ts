import { EdgeModel } from "./edge.model";
import { GearModel } from "./gear.model";
import { PastModel } from "./past.model";
import { SkillModel } from "./skill.model";
import { TroubleModel } from "./trouble.model";

export class CardModel {
  title: string;
  pasts: PastModel[];
  skills: SkillModel[];
  troubles: TroubleModel[];
  edges: EdgeModel[];
  gears: GearModel[];

  constructor() {
    this.title = '';
    this.pasts = [];
    this.skills = [];
    this.troubles = [];
    this.edges = [];
    this.gears = [];
  }

}
