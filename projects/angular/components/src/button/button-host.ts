import { booleanAttribute, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';

/**
 * Internal host behavior for DF button-like directives.
 *
 * @since 22.0
 * @internal
 */
@Directive({
  host: {
    '[attr.type]': 'isButton ? type() : null',
    '[attr.disabled]': 'isButton && disabled() ? "" : null',
    '[attr.aria-disabled]': 'isAnchor && disabled() ? "true" : null',
    '[attr.tabindex]': 'isAnchor && disabled() ? "-1" : tabindex()',
    '(keydown)': 'onKeydown($event)'
  }
})
export class ɵDfButtonHost {
  /**
   * Native button type attribute.
   * @defaultValue `'button'`
   */
  readonly type = input<HTMLButtonElement['type']>('button');
  /**
   * Disabled state for buttons and anchor buttons.
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });
  /**
   * Host tabindex override.
   */
  readonly tabindex = input<string | number | null | undefined>(undefined);
  private readonly hostEl = inject<ElementRef<HTMLButtonElement | HTMLAnchorElement>>(ElementRef).nativeElement;
  private readonly isButton = this.hostEl.tagName.toLowerCase() === 'button';
  private readonly isAnchor = this.hostEl.tagName.toLowerCase() === 'a';

  constructor() {
    // Angular host listener metadata does not expose capture-phase options. Use a native listener so
    // disabled anchor buttons can block clicks before RouterLink or other bubble-phase handlers navigate.
    if (this.isAnchor) {
      const destroyRef = inject(DestroyRef);

      const onClickCapture = (event: Event) => {
        if (this.disabled()) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      };

      this.hostEl.addEventListener('click', onClickCapture, { capture: true });
      destroyRef.onDestroy(() => this.hostEl.removeEventListener('click', onClickCapture, { capture: true }));
    }
  }

  protected onKeydown(event: KeyboardEvent) {
    if (this.isAnchor && this.disabled() && (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar')) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
