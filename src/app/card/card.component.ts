import {Component, Input} from '@angular/core';
import {NgStyle} from "@angular/common";

const imagePositions: [number, number][] = [
  [15, 15],
  [-142, 15],
  [-297, 15],
  [-452, 15],
  [-608, 17],
  [16, -135],
  [-140, -135],
  [-298, -135],
  [-453, -135],
  [-608, -135],
  [15, -295],
  [-143, -295],
  [-298, -295],
  [-455, -295],
  [-607, -295],
  [15, -445],
  [-140, -445],
  [-298, -445],
  [-456, -445],
  [-609, -445],
  [15, -600],
  [-140, -600],
  [-294, -600],
  [-456, -600],
  [-609, -600],
];

export interface CardData {
  id: number;
  imgIdx: number,
  flipped: boolean;
  solved: boolean;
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
}
