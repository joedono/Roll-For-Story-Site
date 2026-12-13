import { Component, inject, OnInit } from '@angular/core';
import { CharacterBuilder } from '../../services/character-builder';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-creation-type',
  styleUrl: './creation-type.less',
  templateUrl: './creation-type.html',
})
export class CreationType implements OnInit {
  private router = inject(Router);
  private builderService = inject(CharacterBuilder);

  ngOnInit(): void {
    if (!this.builderService.hasPlayset()) {
      this.router.navigate(['']);
    }
  }
}
