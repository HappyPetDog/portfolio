import { Component } from '@angular/core';
import { ABOUT } from '../../data/portfolio.data';
import { AssetImageComponent } from '../../shared/components/asset-image/asset-image.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [AssetImageComponent, IconComponent, SectionHeadingComponent, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly about = ABOUT;
}
