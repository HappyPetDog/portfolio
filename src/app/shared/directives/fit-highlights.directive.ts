import {
  AfterViewInit,
  Directive,
  ElementRef,
  OnDestroy,
  inject,
} from '@angular/core';

import { DESKTOP_MEDIA_QUERY } from '../../core/constants/breakpoints';

/**
 * Keeps the experience card free of half-clipped bullets on desktop.
 *
 * Each role is a fixed-height page. If a role's highlights are taller than
 * that page, the trailing bullets would be sliced by the card's bottom edge.
 * Instead of letting them clip, we measure each role and hide the trailing
 * bullets that don't fully fit, so every visible bullet is complete at any
 * viewport size.
 */
@Directive({
  selector: '[appFitHighlights]',
})
export class FitHighlightsDirective implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: ResizeObserver;
  private frame?: number;
  private timer?: ReturnType<typeof setTimeout>;

  ngAfterViewInit(): void {
    const element = this.host.nativeElement;

    if (typeof ResizeObserver !== 'undefined') {
      this.observer = new ResizeObserver(() => this.schedule());
      this.observer.observe(element);
    }

    document.fonts?.ready.then(() => this.schedule());
    this.timer = setTimeout(() => this.schedule(), 250);
    this.schedule();
  }

  private schedule(): void {
    if (this.frame !== undefined) {
      cancelAnimationFrame(this.frame);
    }
    this.frame = requestAnimationFrame(() => {
      this.frame = undefined;
      this.update();
    });
  }

  private update(): void {
    const body = this.host.nativeElement;
    const roles = Array.from(body.querySelectorAll<HTMLElement>('.ExpItem'));
    const bullets = roles.map((role) =>
      Array.from(role.querySelectorAll<HTMLElement>('.ExpItemHighlights li')),
    );

    // Reset to the natural state before re-measuring.
    for (const list of bullets) {
      for (const bullet of list) {
        bullet.style.display = '';
      }
    }
    for (const role of roles) {
      role.style.minHeight = '';
    }

    if (!window.matchMedia(DESKTOP_MEDIA_QUERY).matches) {
      return;
    }

    const available = body.clientHeight;
    if (available <= 0) {
      return;
    }

    // 1px guard against sub-pixel rounding flicker.
    const limit = available - 1;

    roles.forEach((role, index) => {
      // Measure the true content height rather than the page's min-height.
      role.style.minHeight = '0px';

      let last = bullets[index].length - 1;
      while (last >= 0 && role.offsetHeight > limit) {
        bullets[index][last].style.display = 'none';
        last -= 1;
      }

      role.style.minHeight = '';
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.frame !== undefined) {
      cancelAnimationFrame(this.frame);
    }
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }
}
