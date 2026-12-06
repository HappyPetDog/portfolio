import {
  AfterViewInit,
  Directive,
  ElementRef,
  OnDestroy,
  inject,
} from '@angular/core';

/**
 * Marks a scroll container with `data-can-scroll="true"` while there is
 * content below the fold. The card uses that flag to fade its bottom edge
 * and show a small "there's more below" hint.
 */
@Directive({
  selector: '[appScrollCue]',
})
export class ScrollCueDirective implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: ResizeObserver;
  private timer?: ReturnType<typeof setTimeout>;

  private readonly update = () => {
    const element = this.host.nativeElement;
    const remaining =
      element.scrollHeight - element.scrollTop - element.clientHeight;
    element.dataset['canScroll'] = remaining > 4 ? 'true' : 'false';
  };

  ngAfterViewInit(): void {
    const element = this.host.nativeElement;

    element.addEventListener('scroll', this.update, { passive: true });
    window.addEventListener('resize', this.update);

    if (typeof ResizeObserver !== 'undefined') {
      this.observer = new ResizeObserver(this.update);
      this.observer.observe(element);
      for (const child of Array.from(element.children)) {
        this.observer.observe(child);
      }
    }

    document.fonts?.ready.then(() => this.update());
    this.timer = setTimeout(this.update, 250);
    this.update();
  }

  ngOnDestroy(): void {
    const element = this.host.nativeElement;

    element.removeEventListener('scroll', this.update);
    window.removeEventListener('resize', this.update);
    this.observer?.disconnect();

    if (this.timer) {
      clearTimeout(this.timer);
    }
  }
}
