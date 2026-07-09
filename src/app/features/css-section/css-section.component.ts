import { Component } from '@angular/core';
import { comparisonCards, demoCards, measureCards } from '../../data/page-content';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading.component';

@Component({
  selector: 'app-css-section',
  imports: [SectionHeadingComponent],
  templateUrl: './css-section.component.html',
})
export class CssSectionComponent {
  protected readonly comparisonCards = comparisonCards;
  protected readonly demoCards = demoCards;
  protected readonly measureCards = measureCards;
}
