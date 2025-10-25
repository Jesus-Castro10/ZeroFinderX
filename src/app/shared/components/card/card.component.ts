import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
  standalone : false
})
export class CardComponent {

  @Input() title!: string;
  @Input() description!: string;
  @Input() icon: string = 'flask-outline';
  @Output() select = new EventEmitter<void>();

  onSelect() {
    this.select.emit();
  }
}