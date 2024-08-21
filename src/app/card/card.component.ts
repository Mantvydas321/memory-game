import {Component, Input} from '@angular/core';
import {NgStyle} from "@angular/common";

const imagePositions: [number, number][] = [
  [15, 15],
  [-142, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
  [15, 15],
];

export interface CardData {
  id: number;
  imgIdx: number,
  flipped: boolean;
}

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [
    NgStyle
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input({ required: true }) card!: CardData;

  imageStyle(): { [p: string]: any } {
    return {
      'background-position': `${imagePositions[this.card.imgIdx][0]}px ${imagePositions[this.card.imgIdx][1]}px`
    }
  }

  cardClass(): string {
    if (this.card.flipped) {
      return 'flip-card flip-card-flipped';
    } else {
      return 'flip-card';
    }
  }

  onClick() {
    this.card.flipped = !this.card.flipped;
  }
}
