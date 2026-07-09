import { Component } from '@angular/core';
import { AngularSectionComponent } from './features/angular-section/angular-section.component';
import { CssSectionComponent } from './features/css-section/css-section.component';
import { HomeSectionComponent } from './features/home-section/home-section.component';
import { HtmlSectionComponent } from './features/html-section/html-section.component';
import { ReferencesSectionComponent } from './features/references-section/references-section.component';
import { SiteFooterComponent } from './layout/site-footer/site-footer.component';
import { SiteHeaderComponent } from './layout/site-header/site-header.component';

@Component({
  selector: 'app-root',
  imports: [
    SiteHeaderComponent,
    HomeSectionComponent,
    AngularSectionComponent,
    HtmlSectionComponent,
    CssSectionComponent,
    ReferencesSectionComponent,
    SiteFooterComponent,
  ],
  templateUrl: './app.html',
})
export class App {}
