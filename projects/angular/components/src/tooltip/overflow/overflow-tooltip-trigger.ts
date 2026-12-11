import { Directive, effect, input } from '@angular/core';
import { callWidgetFactory, useDirectiveForElement } from '@design-factory/angular/internals';
import { DfTooltip } from '@design-factory/angular/tooltip';
import { createOverflowTooltip } from '@design-factory/core/components/tooltip-overflow';

/**
 * Shows a tooltip on the host when the supplied reference element overflows.
 * The tooltip content is the `[dfTooltip]` value when provided, otherwise the reference text.
 * Without a reference, it behaves like a plain `DfTooltip` and is always enabled (unless `dfTooltipDisabled`).
 */
@Directive({
  selector: '[dfOverflowTooltipTrigger]'
})
export class ɵDfOverflowTooltipTrigger extends DfTooltip {
  readonly reference = input<HTMLElement | undefined>(undefined, { alias: 'dfOverflowTooltipTrigger' });

  constructor() {
    super();
    const overflow = callWidgetFactory(createOverflowTooltip);
    useDirectiveForElement(this.reference, overflow.directives.referenceDirective);
    effect(() => {
      this._agnosWidget.patch({
        content: this.content() || overflow.state.content(),
        disabled: this.disabled() || (!!this.reference() && !overflow.state.overflowing())
      });
    });
  }
}
