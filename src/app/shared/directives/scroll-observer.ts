import { afterNextRender, DestroyRef, Directive, ElementRef, input, output } from '@angular/core';

@Directive({
  selector: '[appScrollObserver]',
})
export class ScrollObserver {
  readonly disabled = input(false);
  readonly scrolled = output<void>();

  constructor(elementRef: ElementRef, destroyRef: DestroyRef) {
    afterNextRender(() => {      
      console.log(this.disabled());
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !this.disabled()) {
            console.log("The div Detected")
            this.scrolled.emit();
          }
        },
        { root: null, rootMargin: '200px' },
      );

      observer.observe(elementRef.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
