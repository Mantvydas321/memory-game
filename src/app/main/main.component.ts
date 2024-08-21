import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import {CardComponent, CardData} from "../card/card.component";

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    CardComponent
  ],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {
  cards: CardData[];

  constructor() {
    const range = Array.from(Array(50).keys());

    console.log(range)
    this.cards = range.map((i) => {
      return {
        id: i,
        imgIdx: i % 25,
        flipped: true
      };
    });
  }
}
