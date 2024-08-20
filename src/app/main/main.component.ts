import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Card } from '../card';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule
  ],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})

export class MainComponent {

  cards: Card[] = [
    { position: '15px 15px', flipped: false },
    { position: '-142px 15px', flipped: false },
    { position: '-297px 15px', flipped: false },
    { position: '-452px 15px', flipped: false },
    { position: '-608px 17px', flipped: false },
    { position: '16px -135px', flipped: false },
    { position: '-140px -135px', flipped: false },
    { position: '-298px -135px', flipped: false },
    { position: '-453px -135px', flipped: false },
    { position: '-608px -135px', flipped: false },
    { position: '15px -295px', flipped: false },
    { position: '-143px -295px', flipped: false },
    { position: '-298px -295px', flipped: false },
    { position: '-455px -295px', flipped: false },
    { position: '-607px -295px', flipped: false },
    { position: '15px -445px', flipped: false },
    { position: '-140px -445px', flipped: false },
    { position: '-298px -445px', flipped: false },
    { position: '-456px -445px', flipped: false },
    { position: '-609px -445px', flipped: false },
    { position: '15px -600px', flipped: false },
    { position: '-140px -600px', flipped: false },
    { position: '-294px -600px', flipped: false },
    { position: '-456px -600px', flipped: false },
    { position: '-609px -600px', flipped: false }
  ];

  shuffledCards: Card[] = [];

  ngOnInit(): void {
    this.shuffleCards();
  }

  shuffleCards(): void {
    this.shuffledCards = [...this.cards, ...this.cards]; // Duplicate each card
    this.shuffledCards = this.shuffledCards.map(e => structuredClone(e));

    this.shuffledCards.sort(() => Math.random() - 0.5); // Shuffle the array
  }

  cardClass(): string {
    for(var card of this.cards){
    if (card.flipped) {
      return 'flip-card flip-card-flipped';
    } else {
      return 'flip-card';
    }
  }
  return ''
  }

  onCardClick(card: Card){
    if(card.flipped == true){
      card.flipped = false;
    } else{
      card.flipped = true;
    }
  }
}
