import { Component, input } from '@angular/core';
import { generateId } from '@design-factory/core/utils/id';

/**
 * Displays supporting text for a control inside a {@link DfFormField}.
 *
 * The parent form field automatically includes the hint ID in the control's `aria-describedby`
 * attribute.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-hint',
  host: {
    class: 'df-hint',
    '[attr.id]': 'id()'
  },
  template: `<ng-content />`
})
export class DfHint {
  /**
   * The unique ID applied to the hint element.
   *
   * @defaultValue `'dfId-[number]'`
   */
  readonly id = input(generateId());
}
