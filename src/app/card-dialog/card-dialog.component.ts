import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-card-dialog',
  standalone: true,
  imports: [],
  templateUrl: './card-dialog.component.html',
  styleUrl: './card-dialog.component.scss'
})
export class CardDialogComponent {
  @Output() cardCountSelected = new EventEmitter<number>();

  selectCardCount(count: number) {
    this.cardCountSelected.emit(count);
  }

}
