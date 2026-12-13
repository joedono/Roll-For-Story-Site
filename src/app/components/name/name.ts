import { Component, inject, OnInit } from '@angular/core';
import { CharacterBuilder } from '../../services/character-builder';
import { Router } from '@angular/router';
import { Buttons } from '../_buttons/buttons';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [ FormsModule, Buttons],
  selector: 'app-name',
  styleUrl: './name.less',
  templateUrl: './name.html',
})
export class Name implements OnInit {
  private router = inject(Router);
  private builderService = inject(CharacterBuilder);
  
  name: string = '';

  ngOnInit(): void {
    if (!this.builderService.hasPlayset()) {
      this.router.navigate(['']);
    }
  }

  continue(): void {
    if (this.name == ''){
      alert('You need a Name');
    } else {
      this.builderService.setName(this.name);
      let queryParams = this.builderService.getCharacterQueryString();
      this.router.navigate(['character-sheet'], { queryParams: queryParams });
    }
  }

  reset(): void {
    this.builderService.reset();
    this.router.navigate(['']);
  }
}
