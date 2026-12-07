import {
  DestroyRef,
  Directive,
  afterNextRender,
  inject,
} from '@angular/core';

import { DESKTOP_MEDIA_QUERY } from '../../core/constants/breakpoints';

/* Desktop-only snap controller.
 *
 * The page is made of full-height `.Section` blocks. Native scroll-snap is
 * avoided because mandatory snap makes a single wheel notch snap back in
 * place, while fast input flings across several sections.
 *
 * Instead this maps exactly one wheel *gesture* to exactly one step:
 *  - Over a scrollable card body, the gesture advances that body by one
 *    viewport (a full page when pages fit, a chunk of a taller page
 *    otherwise). The gesture is "spent" on the card, so it never also moves
 *    the page.
 *  - A gesture that starts with no card room to scroll advances a single
 *    section, then swallows the rest of the gesture until the wheel idles.
 *
 * Extra events inside a gesture are swallowed, so a fling can never skip a
 * card page or a section.
 */
const MIN_WIDTH_QUERY = DESKTOP_MEDIA_QUERY;
const GESTURE_IDLE_MS = 180;
const SETTLE_IDLE_MS = 100;
const SETTLE_FALLBACK_MS = 900;
const EDGE_THRESHOLD = 20;

@Directive({
  selector: '[appSectionSnap]',
})
export class SectionSnapDirective {
  private readonly destroyRef = inject(DestroyRef);

  private gestureTimer?: ReturnType<typeof setTimeout>;
  private settleTimer?: ReturnType<typeof setTimeout>;
  private settleFallback?: ReturnType<typeof setTimeout>;

  private gestureActive = false;
  private gestureKind: 'card' | 'section' | null = null;
  private activeScroller: HTMLElement | null = null;
  private cardStep: { el: HTMLElement; target: number } | null = null;
  private sectionAdvanced = false;
  private cardStepped = false;
  private edgeAccum = 0;
  private animating = false;

  constructor() {
    afterNextRender(() => {
      window.addEventListener('wheel', this.onWheel, {
        capture: true,
        passive: false,
      });
      window.addEventListener('scroll', this.onScroll, { passive: true });

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('wheel', this.onWheel, true);
        window.removeEventListener('scroll', this.onScroll);
        clearTimeout(this.gestureTimer);
        clearTimeout(this.settleTimer);
        clearTimeout(this.settleFallback);
      });
    });
  }

  private readonly onScroll = (): void => {
    if (!this.animating) {
      return;
    }
    clearTimeout(this.settleTimer);
    this.settleTimer = setTimeout(() => {
      this.animating = false;
    }, SETTLE_IDLE_MS);
  };

  private readonly onWheel = (event: WheelEvent): void => {
    if (
      event.ctrlKey ||
      !window.matchMedia(MIN_WIDTH_QUERY).matches ||
      document.querySelector('dialog[open]')
    ) {
      return;
    }

    const delta = this.normalizeDelta(event);
    if (Math.abs(delta) < 0.5) {
      return;
    }
    const direction = delta > 0 ? 1 : -1;

    const starting = !this.gestureActive;
    this.gestureActive = true;
    clearTimeout(this.gestureTimer);
    this.gestureTimer = setTimeout(() => {
      this.gestureActive = false;
      this.gestureKind = null;
      this.activeScroller = null;
      this.sectionAdvanced = false;
      this.cardStepped = false;
      this.edgeAccum = 0;
    }, GESTURE_IDLE_MS);

    // Never let leftover input interrupt an in-flight section transition.
    if (this.animating) {
      event.preventDefault();
      return;
    }

    if (starting) {
      this.activeScroller = this.findScrollable(event.target, direction);
      this.gestureKind = this.activeScroller ? 'card' : 'section';
      this.sectionAdvanced = false;
      this.cardStepped = false;
      this.edgeAccum = 0;
    }

    if (this.gestureKind === 'card') {
      // One wheel gesture advances the card by exactly one viewport (a full
      // page when pages fit, a chunk of a taller page otherwise). Extra
      // events in the same gesture are swallowed so a fling cannot skip.
      event.preventDefault();
      if (this.cardStepped) {
        return;
      }
      this.edgeAccum += Math.abs(delta);
      if (this.edgeAccum < EDGE_THRESHOLD) {
        return;
      }
      this.cardStepped = true;
      this.stepCard(this.activeScroller, direction);
      return;
    }

    // Section gesture: advance once, then swallow the rest of the gesture.
    event.preventDefault();
    if (this.sectionAdvanced) {
      return;
    }

    this.edgeAccum += Math.abs(delta);
    if (this.edgeAccum < EDGE_THRESHOLD) {
      return;
    }

    const current = this.currentSection(event.target);
    if (!current) {
      return;
    }

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('.Section'),
    );
    const target = sections[sections.indexOf(current) + direction];
    if (!target) {
      return;
    }

    this.sectionAdvanced = true;
    this.scrollToSection(target);
  };

  private scrollToSection(target: HTMLElement): void {
    this.animating = true;
    clearTimeout(this.settleFallback);
    this.settleFallback = setTimeout(() => {
      this.animating = false;
    }, SETTLE_FALLBACK_MS);

    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY,
      behavior: this.reducedMotion ? 'auto' : 'smooth',
    });
  }

  private stepCard(scroller: HTMLElement | null, direction: number): void {
    if (!scroller || !this.canScroll(scroller, direction)) {
      return;
    }

    const page = scroller.clientHeight;
    const max = scroller.scrollHeight - page;

    // Continue from the previous target so two quick gestures queue
    // smoothly instead of re-reading a mid-animation scrollTop (which could
    // otherwise skip a page).
    const previous = this.cardStep;
    const continuing =
      previous?.el === scroller &&
      Math.abs(scroller.scrollTop - previous.target) <= page * 1.2;
    const base = continuing ? previous!.target : scroller.scrollTop;

    const target = Math.min(max, Math.max(0, base + direction * page));
    this.cardStep = { el: scroller, target };

    scroller.scrollTo({
      top: target,
      behavior: this.reducedMotion ? 'auto' : 'smooth',
    });
  }

  private get reducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  private canScroll(element: HTMLElement, direction: number): boolean {
    const max = element.scrollHeight - element.clientHeight;
    if (max <= 1) {
      return false;
    }
    return direction > 0 ? element.scrollTop < max - 0.5 : element.scrollTop > 0.5;
  }

  /** Nearest vertical scroller (e.g. a card body) that still has room to
   *  move in `direction`, walking up from the event target. */
  private findScrollable(
    target: EventTarget | null,
    direction: number,
  ): HTMLElement | null {
    let element = target instanceof Element ? (target as HTMLElement) : null;

    while (element && element !== document.body && element !== document.documentElement) {
      const overflowY = getComputedStyle(element).overflowY;
      if (
        (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
        this.canScroll(element, direction)
      ) {
        return element;
      }
      element = element.parentElement;
    }

    return null;
  }

  private currentSection(target: EventTarget | null): HTMLElement | null {
    if (target instanceof Element) {
      const section = target.closest<HTMLElement>('.Section');
      if (section) {
        return section;
      }
    }

    let nearest: HTMLElement | null = null;
    let nearestDistance = Infinity;
    for (const section of document.querySelectorAll<HTMLElement>('.Section')) {
      const distance = Math.abs(section.getBoundingClientRect().top);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = section;
      }
    }
    return nearest;
  }

  private normalizeDelta(event: WheelEvent): number {
    if (event.deltaMode === 1) {
      return event.deltaY * 16;
    }
    if (event.deltaMode === 2) {
      return event.deltaY * window.innerHeight;
    }
    return event.deltaY;
  }
}
