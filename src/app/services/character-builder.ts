import { Service } from '@angular/core';
import { PlaysetMetaModel } from '../models/playset-meta.model';
import { Observable, of } from 'rxjs';

@Service()
export class CharacterBuilder {
  private playsetMeta: PlaysetMetaModel = new PlaysetMetaModel();
  private playsetDataUrl: string = '';

  setPlayset(playset: PlaysetMetaModel): Observable<any> {
    this.playsetMeta = playset;
    this.playsetDataUrl = playset.file;

    // TODO init playset
    return of(null)
  }

  hasPlayset(): boolean {
    return this.playsetMeta.name != '';
  }

}
