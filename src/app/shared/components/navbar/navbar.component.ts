import {
  Component,
  DestroyRef,
  HostListener,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { NAV_LINKS, PROFILE } from '../../../data/portfolio.data';
import { ThemeService } from '../../../core/services/theme.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-navbar',
  imports: [IconComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  readonly links = NAV_LINKS;
  readonly profile = PROFILE;

  private readonly themeService = inject(ThemeService);
  private readonly destroyRef = inject(DestroyRef);

  readonly isDark = this.themeService.isDark;
  readonly menuOpen = signal(false);
  readonly activeSection = signal<string>('home');
  readonly scrolled = signal(false);

  isActive(id: string): boolean {
    return this.activeSection() === id;
  }

  private ticking = false;
  private suppressUntil = 0;

  onNavClick(id: string): void {
    this.activeSection.set(id);
    this.suppressUntil = performance.now() + 1200;
    this.closeMenu();
  }

  constructor() {
    afterNextRender(() => {
      this.updateFromScroll();

      const onScroll = (): void => {
        if (this.ticking) {
          return;
        }
        this.ticking = true;
        requestAnimationFrame(() => {
          this.updateFromScroll();
          this.ticking = false;
        });
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
    });
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  private updateFromScroll(): void {
    this.scrolled.set(window.scrollY > 16);

    if (performance.now() < this.suppressUntil) {
      return;
    }

    const marker = Math.max(120, window.innerHeight * 0.35);
    let current = '';

    for (const link of this.links) {
      const section = document.getElementById(link.id);
      if (!section) {
        continue;
      }

      const rect = section.getBoundingClientRect();
      if (rect.top <= marker && rect.bottom > marker) {
        current = link.id;
        break;
      }
    }

    if (!current) {
      for (const link of this.links) {
        const section = document.getElementById(link.id);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = link.id;
        }
      }
    }

    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 12;

    if (atBottom) {
      current = 'contact';
    }

    this.activeSection.set(current || 'home');
  }
}
