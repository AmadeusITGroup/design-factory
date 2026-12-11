import { Component, input, signal } from '@angular/core';
import { generateId } from '@design-factory/core/utils/id';

/**
 * Panel for routed content. Project an application-owned `RouterOutlet` inside and reference it from `DfTabSetNav.panel`.
 * Styling is supplied by `DfTabSetNav`, not by this component.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-tabset-nav-panel',
  host: {
    class: 'df-tabset-panel df-tabset-nav-panel',
    '[id]': 'id()',
    '[attr.role]': 'labelledBy() ? "tabpanel" : null',
    '[attr.aria-labelledby]': 'labelledBy()'
  },
  template: `<ng-content />`
})
export class DfTabSetNavPanel {
  /** ID of the routed panel. Generated when omitted. */
  readonly id = input(generateId());

  /** @internal */
  readonly labelledBy = signal<string | undefined>(undefined);
}
