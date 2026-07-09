import { Component } from '@angular/core';
import { referenceGroups } from '../../data/page-content';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading.component';

@Component({
  selector: 'app-references-section',
  imports: [SectionHeadingComponent],
  templateUrl: './references-section.component.html',
})
export class ReferencesSectionComponent {
  protected readonly referenceGroups = referenceGroups;
}
