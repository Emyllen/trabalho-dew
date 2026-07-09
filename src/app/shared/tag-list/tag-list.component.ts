import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tag-list',
  templateUrl: './tag-list.component.html',
})
export class TagListComponent {
  @Input() ariaLabel = 'Lista de tags';
  @Input({ required: true }) tags: readonly string[] = [];
}
