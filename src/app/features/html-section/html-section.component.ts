import { Component } from '@angular/core';
import { semanticTags } from '../../data/page-content';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading.component';

@Component({
  selector: 'app-html-section',
  imports: [SectionHeadingComponent],
  templateUrl: './html-section.component.html',
})
export class HtmlSectionComponent {
  protected readonly semanticTags = semanticTags;
}
