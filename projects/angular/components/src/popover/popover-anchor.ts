import { booleanAttribute, Directive, effect, ElementRef, inject, input } from '@angular/core';
import { DfPopover } from './popover';

/**
 * Links a focusable host element to a popover component.
 * @since 22.1
 */
@Directive({
  selector: '[dfPopover]'
})
export class DfPopoverAnchor {
  /**
   * Popover component associated with this focusable host.
   */
  readonly popover = input.required<DfPopover>({ alias: 'dfPopover' });

  /**
   * Whether clicks on the associated trigger are disabled. This does not prevent opening through `open()`,
   * `toggle()` or `[(opened)]`. A disabled trigger has no `aria-haspopup`, and has `aria-expanded` and
   * `aria-controls` only while the popover is open.
   * @defaultValue `false`
   */
  readonly dfPopoverDisabled = input(false, { transform: booleanAttribute });

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    effect((onCleanup) => {
      const popover = this.popover();
      popover['anchorElement'].set(element);
      popover['anchorDisabled$'].set(this.dfPopoverDisabled());
      onCleanup(() => {
        if (popover['anchorElement']() === element) {
          popover['anchorElement'].set(undefined);
        }
      });
    });
  }
}
