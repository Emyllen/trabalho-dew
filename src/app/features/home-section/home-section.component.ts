import { Component } from '@angular/core';
import { heroTags, newsCards, planSteps } from '../../data/page-content';
import { InfoCardComponent } from '../../shared/info-card/info-card.component';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading.component';
import { TagListComponent } from '../../shared/tag-list/tag-list.component';

@Component({
  selector: 'app-home-section',
  imports: [SectionHeadingComponent, InfoCardComponent, TagListComponent],
  templateUrl: './home-section.component.html',
})
export class HomeSectionComponent {
  protected readonly heroTags = heroTags;
  protected readonly newsCards = newsCards;
  protected readonly planSteps = planSteps;
}
