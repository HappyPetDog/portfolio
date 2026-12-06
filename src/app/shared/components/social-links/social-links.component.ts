import { Component, input } from '@angular/core';
import type { SocialLink } from '../../../core/models/portfolio.models';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-social-links',
  imports: [IconComponent],
  templateUrl: './social-links.component.html',
  styleUrl: './social-links.component.scss',
})
export class SocialLinksComponent {
  readonly links = input.required<readonly SocialLink[]>();
  readonly variant = input<'inline' | 'cards' | 'pills'>('inline');
  readonly label = input<string>('Social links');

  protected isExternal(href: string): boolean {
    return href.startsWith('http');
  }
}
