import {
  AfterViewInit,
  Directive,
  ElementRef,
  OnDestroy,
  inject,
} from '@angular/core';

/**
 * Turns a scrollable card body into a set of clamped pages on desktop.
 * One wheel gesture advances exactly one page; once the card reaches its
 * first or last page, the same gesture moves the page to the neighbouring
 * section so the card never traps the scroll.
 */
@Directive({
  selector: '[appSnapScroll]',
})
export class SnapScrollDirective implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private locked = false;
  private unlockTimer?: ReturnType<typeof setTimeout>;

  private readonly onWheel = (event: WheelEvent) => {
    const element = this.host.nativeElement;

    if (
      event.ctrlKey ||
      Math.abs(event.deltaY) < 1 ||
      !window.matchMedia('(min-width: 901px)').matches ||
      element.scrollHeight <= element.clientHeight + 1
    ) {
      return;
    }

    const pageHeight = element.clientHeight;
    const maxScrollTop = Math.max(
      0,
      element.scrollHeight - pageHeight,
    );
    const direction = event.deltaY > 0 ? 1 : -1;

    // At the first/last page, advance the whole section in the same
    // gesture. Letting the native document snap handle it would need a
    // large scroll delta; a single wheel notch would otherwise snap back
    // and leave the card feeling stuck.
    if (
      (direction > 0 && element.scrollTop >= maxScrollTop - 1) ||
      (direction < 0 && element.scrollTop <= 1)
    ) {
      this.goToAdjacentSection(direction, event);
      return;
    }

    const currentPage = Math.round(element.scrollTop / pageHeight);
    const targetTop = (currentPage + direction) * pageHeight;

    if (targetTop < 0 || targetTop > maxScrollTop + 1) {
      return;
    }

    event.preventDefault();

    if (this.locked) {
      return;
    }

    this.locked = true;
    element.scrollTo({
      top: targetTop,
      behavior: this.reducedMotion ? 'auto' : 'smooth',
    });

    this.unlockTimer = setTimeout(() => {
      this.locked = false;
    }, 650);
  };

  private get reducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  private goToAdjacentSection(direction: number, event: WheelEvent): void {
    const section = this.host.nativeElement.closest<HTMLElement>('.section');
    if (!section) {
      return;
    }

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('.section'),
    );
    const target = sections[sections.indexOf(section) + direction];
    if (!target) {
      return;
    }

    event.preventDefault();

    if (this.locked) {
      return;
    }

    this.locked = true;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY,
      behavior: this.reducedMotion ? 'auto' : 'smooth',
    });

    this.unlockTimer = setTimeout(() => {
      this.locked = false;
    }, 650);
  }

  ngAfterViewInit(): void {
    this.host.nativeElement.addEventListener('wheel', this.onWheel, {
      passive: false,
    });
  }

  ngOnDestroy(): void {
    this.host.nativeElement.removeEventListener('wheel', this.onWheel);
    if (this.unlockTimer) {
      clearTimeout(this.unlockTimer);
    }
  }
}
