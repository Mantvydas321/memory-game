import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import {CardComponent, CardData} from "../card/card.component";
import { CardDialogComponent } from "../card-dialog/card-dialog.component";
import { count } from 'rxjs';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    CardComponent,
    CardDialogComponent
],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {
  cards: CardData[];
  shuffledCards: CardData[] = [];
  selectedCards: CardData[] = [];
  gameWon: boolean = false;
  count: number = 0;

  constructor() {
    this.cards = [];
  }

  shuffleCards() {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  startGame(cardCount: number){
    this.count = cardCount;
    this.gameWon = false;
    const range = Array.from(Array(cardCount).keys());

    this.cards = range.map((i) => {
      return {
        id: i,
        imgIdx: i % (cardCount / 2), // Ensure that we only have pairs
        flipped: true,
        solved: false
      };
    });

    this.shuffleCards();
  }

  onClick(card: CardData, ) {
    if (card.solved || !card.flipped) {
      return;
    }

    card.flipped = !card.flipped;

    this.selectedCards.push(card);

    if (this.selectedCards.length === 2) {
      if (this.selectedCards[0].imgIdx === this.selectedCards[1].imgIdx) {
        this.selectedCards[0].solved = true;
        this.selectedCards[1].solved = true;
        this.selectedCards = [];

        if (this.cards.every(card => card.solved)) {
          this.gameWon = true;
        }
      } else {
        const cardA = this.selectedCards[0];
        const cardB = this.selectedCards[1];
        this.selectedCards = [];
        setTimeout(() => {
          cardA.flipped = true;
          cardB.flipped = true;
        }, 800);
      }
    }
  }

  onCardCountSelected(count: number) {
    this.startGame(count);

    console.log(this.cards)
  }

  gridclass(){
    if(this.count === 16){
      return 'grid-4x4';
    } else if(this.count === 36){
      return 'grid-6x6'
    } else{
      return 'grid-5x10'
    }
  }

  playAgain() {
    this.count = 0;
    this.cards = [];
    this.gameWon = false;
    this.selectedCards = [];
  }
}
