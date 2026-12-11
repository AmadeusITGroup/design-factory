import { booleanAttribute, Component, inject, input } from '@angular/core';
import { ɵDfButtonGroupInjectionToken } from '@design-factory/angular/button';
import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { DfFormFieldControl, DfFormFieldControlReference } from '@design-factory/angular/form-field';
import { ɵDfCheckboxButtonGroupHost } from './checkbox-button-group-host';

/**
 * Groups independently selectable {@link DfCheckboxButton} controls with button-style presentation.
 *
 * This component preserves native checkbox semantics while using the shared button-group API. Give the
 * group an accessible name with `aria-label` or `aria-labelledby`.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-checkbox-button-group',
  hostDirectives: [
    {
      directive: ɵDfCheckboxButtonGroupHost,
      inputs: ['size', 'aria-describedby', 'aria-label', 'aria-labelledby']
    }
  ],
  providers: [{ provide: ɵDfButtonGroupInjectionToken, useExisting: DfCheckboxButtonGroup }],
  host: {
    role: 'group',
    '[class.df-btn-group]': '!spaced()',
    '[class.df-btn-group-detached]': 'spaced()',
    '[class.df-btn-group-horizontal]': `orientation() === 'horizontal'`,
    '[class.df-btn-group-vertical]': `orientation() === 'vertical'`,
    '[attr.aria-label]': 'checkboxButtonGroupHost.ariaLabel() || null',
    '[attr.aria-labelledby]': 'checkboxButtonGroupHost.effectiveAriaLabelledby()',
    '[attr.aria-describedby]': 'checkboxButtonGroupHost.effectiveAriaDescribedBy()'
  },
  template: `<ng-content />`
})
export class DfCheckboxButtonGroup extends DfButtonGroup implements DfFormFieldControlReference {
  private readonly checkboxButtonGroupHost = inject(ɵDfCheckboxButtonGroupHost, { self: true });
  /** @internal */
  readonly formFieldControl: DfFormFieldControl = this.checkboxButtonGroupHost;

  /** Button appearance for projected {@link DfCheckboxButton} controls. @defaultValue `'solid'` */
  override readonly appearance = input<'solid' | 'outline'>('solid');

  /** Separates checkbox buttons with gaps instead of joining their borders. @defaultValue `false` */
  readonly spaced = input(false, { transform: booleanAttribute });

  /** The effective size of the buttons in the group. @internal */
  override readonly effectiveSize = this.checkboxButtonGroupHost.effectiveSize;
}
