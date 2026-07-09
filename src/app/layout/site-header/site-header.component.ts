import { Component } from '@angular/core';
import { headerStats, navItems } from '../../data/page-content';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.component.html',
})
export class SiteHeaderComponent {
  protected readonly headerStats = headerStats;
  protected readonly navItems = navItems;
}
