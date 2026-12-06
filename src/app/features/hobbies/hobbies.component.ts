import { Component } from '@angular/core';
import type { Hobby } from '../../core/models/portfolio.models';
import { HOBBIES } from '../../data/portfolio.data';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-hobbies',
  imports: [SectionHeadingComponent, RevealDirective],
  templateUrl: './hobbies.component.html',
  styleUrl: './hobbies.component.scss',
})
export class HobbiesComponent {
  readonly hobbies = HOBBIES;

  private readonly now = new Date();

  /** Fills the live `{duration}` token in a hobby description. */
  descriptionFor(hobby: Hobby): string {
    if (!hobby.durationStart) {
      return hobby.description;
    }

    return hobby.description.replace(
      '{duration}',
      this.formatDuration(hobby.durationStart),
    );
  }

  private formatDuration(isoDate: string): string {
    const start = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(start.getTime())) {
      return 'a while';
    }

    const days = Math.max(
      0,
      Math.floor((this.now.getTime() - start.getTime()) / 86_400_000),
    );
    const months = Math.round(days / 30.44);

    if (days < 1) {
      return 'less than a day';
    }

    if (days === 1) {
      return 'a day';
    }

    if (days < 14) {
      return `${days} days`;
    }

    if (months < 1) {
      return 'less than a month';
    }

    if (months < 12) {
      return `${months} month${months === 1 ? '' : 's'}`;
    }

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    const yearLabel = `${years} year${years === 1 ? '' : 's'}`;

    if (!remainingMonths) {
      return yearLabel;
    }

    return `${yearLabel} and ${remainingMonths} month${remainingMonths === 1 ? '' : 's'}`;
  }
}
