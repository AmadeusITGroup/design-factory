import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, ElementRef, inject, Injector, PLATFORM_ID, Service } from '@angular/core';

export const DF_INITIAL_TRANSITION_VARIABLE = '--df-internal-initial-transition';

/**
 * Batches first-frame transition suppression for components whose visual state is applied by Angular bindings.
 *
 * Angular may attach host class bindings one tick after an element is inserted when routed views render.
 * See https://github.com/angular/angular/issues/57528 and https://github.com/angular/angular/issues/66923.
 * That briefly animates initial color, background, border, or position changes and causes a visible flicker on first
 * render. Components that opt in keep CSS transitions disabled until the first client frame after Angular render, so
 * those initial binding updates do not animate.
 *
 * @internal
 */
@Service()
export class DfInitialTransitionScheduler {
  private readonly injector = inject(Injector);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly pending = new Set<HTMLElement>();

  register(element: HTMLElement): void {
    if (!this.isBrowser) {
      return;
    }

    element.style.setProperty(DF_INITIAL_TRANSITION_VARIABLE, 'none');
    if (this.pending.size === 0) {
      this.scheduleFlush();
    }
    this.pending.add(element);
  }

  private scheduleFlush() {
    afterNextRender(
      () => {
        requestAnimationFrame(() => {
          for (const element of this.pending) {
            element.style.removeProperty(DF_INITIAL_TRANSITION_VARIABLE);
          }
          this.pending.clear();
        });
      },
      { injector: this.injector }
    );
  }
}

/**
 * Suppresses transitions on the current element until the first client frame after Angular render.
 *
 * @internal
 */
export function suppressInitialTransition() {
  const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  inject(DfInitialTransitionScheduler).register(element);
}
