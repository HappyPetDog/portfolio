import { Component } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { AssetImageComponent } from '../../shared/components/asset-image/asset-image.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-projects',
  imports: [
    AssetImageComponent,
    IconComponent,
    SectionHeadingComponent,
    RevealDirective,
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  readonly projects = PROJECTS;
}
