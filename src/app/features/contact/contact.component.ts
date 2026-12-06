import { Component } from '@angular/core';
import { CONTACT, PROFILE, SOCIAL_LINKS } from '../../data/portfolio.data';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SocialLinksComponent } from '../../shared/components/social-links/social-links.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [IconComponent, SocialLinksComponent, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly contact = CONTACT;
  readonly profile = PROFILE;
  readonly socialLinks = SOCIAL_LINKS;
  readonly year = new Date().getFullYear();
}
