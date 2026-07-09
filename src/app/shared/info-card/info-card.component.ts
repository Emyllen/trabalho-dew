import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-info-card',
  templateUrl: './info-card.component.html',
})
export class InfoCardComponent {
  @Input() cardClass = 'panel';
  @Input() label = '';
  @Input({ required: true }) title!: string;
  @Input() description = '';
}
