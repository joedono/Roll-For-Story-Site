import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { PlaysetMetaModel } from '../../models/playset-meta.model';
import { Router } from '@angular/router';
import { PlaysetsApi } from '../../services/playsets-api';
import { CharacterBuilder } from '../../services/character-builder';
import { Buttons } from '../_buttons/buttons';

@Component({
  imports: [ Buttons ],
  selector: 'app-playsets',
  styleUrl: './playsets.less',
  templateUrl: './playsets.html',
})
export class Playsets implements OnInit {
  playsets: PlaysetMetaModel[] = [];
  selectedPlayset: PlaysetMetaModel | undefined;

  private router = inject(Router);
  private playsetsApi = inject(PlaysetsApi);
  private characterBuilder = inject(CharacterBuilder);
  private cdRef = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.playsetsApi.getPlaysets().subscribe(playsets => {
      this.playsets = playsets;
      this.cdRef.detectChanges();
    });
  }

  onPlaysetSelect(playset: PlaysetMetaModel) {
    this.selectedPlayset = playset;
  }

  continue() {
    if (this.selectedPlayset) {
      this.characterBuilder.setPlayset(this.selectedPlayset).subscribe(_ => {
        this.router.navigate(['/creation']);
      })
    } else {
      alert('Please select a playset.');
    }
  }

  reset() {
    this.selectedPlayset = undefined;
  }
}
