import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CharacterBuilder } from '../../services/character-builder';
import { Buttons } from '../_buttons/buttons';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [ FormsModule, Buttons],
  selector: 'app-card',
  styleUrl: './card.less',
  templateUrl: './card.html',
})
export class Card implements OnInit {
  private router = inject(Router);
  private builderService = inject(CharacterBuilder);
  
  cards: string[] = [];
  selectedCard: string = '';
  level: number = 0;

  ngOnInit(): void {
    if (!this.builderService.hasPlayset()) {
      this.router.navigate(['']);
      return;
    }
    
    this.cards = this.builderService.getCards();
    this.level = this.builderService.getCurrentLevel();
  }

  selectCard(card: string): void {
    this.selectedCard = card;
  }

  private selectRandomCard(): string {
    return this.cards[Math.floor(Math.random() * this.cards.length)];
  }

  continue(): void {
    let card: string = this.selectedCard;
    if (card == '') {
      alert('You must select a Card');
    } else {
      if (card == 'Random') {
        card = this.selectRandomCard();
      }
  
      this.builderService.setCurrentCard(card);
      this.router.navigate(['quality']);
    }
  }

  reset(): void {
    this.builderService.reset();
    this.router.navigate(['']);
  }
}
