import { Component } from '@angular/core';
import { angularConcepts } from '../../data/page-content';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading.component';

@Component({
  selector: 'app-angular-section',
  imports: [SectionHeadingComponent],
  templateUrl: './angular-section.component.html',
})
export class AngularSectionComponent {
  protected readonly angularConcepts = angularConcepts;
  protected selectedConceptSlug = angularConcepts[0].slug;

  protected get selectedConcept() {
    return (
      this.angularConcepts.find((concept) => concept.slug === this.selectedConceptSlug) ??
      this.angularConcepts[0]
    );
  }

  protected selectConcept(slug: string) {
    this.selectedConceptSlug = slug;
  }
}
