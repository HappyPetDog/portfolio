import { Component } from '@angular/core';
import { HERO } from '../../data/portfolio.data';
import { AssetImageComponent } from '../../shared/components/asset-image/asset-image.component';
import { IconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-home',
  imports: [AssetImageComponent, IconComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly hero = HERO;
}
