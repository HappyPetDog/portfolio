import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { of } from 'rxjs';
import { RESUME, SKILLS } from '../../data/portfolio.data';
import { AssetService } from '../../core/services/asset.service';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { FitHighlightsDirective } from '../../shared/directives/fit-highlights.directive';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { ScrollCueDirective } from '../../shared/directives/scroll-cue.directive';

const SKILLS_PER_PAGE = 8;

function chunk<T>(items: readonly T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    pages.push(items.slice(index, index + size));
  }
  return pages;
}

@Component({
  selector: 'app-skills-experience',
  imports: [
    AsyncPipe,
    IconComponent,
    SectionHeadingComponent,
    FitHighlightsDirective,
    RevealDirective,
    ScrollCueDirective,
  ],
  templateUrl: './skills-experience.component.html',
  styleUrl: './skills-experience.component.scss',
})
export class SkillsExperienceComponent {
  readonly skills = SKILLS;
  readonly skillPages = chunk(this.skills.items, SKILLS_PER_PAGE);

  private readonly assets = inject(AssetService);
  readonly resumeHref$ = RESUME.externalUrl
    ? of(RESUME.externalUrl)
    : this.assets.url(RESUME.storagePath, RESUME.fallbackUrl);
}
