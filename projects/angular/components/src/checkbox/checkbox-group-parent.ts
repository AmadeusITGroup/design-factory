import { Component, inject } from '@angular/core';
import { DfCheckbox } from './checkbox';
import { ɵDfCheckboxGroupToken } from './checkbox-group-context';

/**
 * @import { DfCheckboxGroup } from '@design-factory/angular/checkbox';
 */

/**
 * Projected select-all checkbox for a {@link DfCheckboxGroup}.
 *
 * Its content becomes the checkbox label. The surrounding group derives its checked and
 * indeterminate states from projected option checkboxes and updates those options when this control
 * changes.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-checkbox-group-parent',
  imports: [DfCheckbox],
  template: `
    <df-checkbox
      [checked]="checkboxGroup.allChildrenChecked()"
      [indeterminate]="checkboxGroup.indeterminate()"
      (checkedChange)="checkboxGroup.setAllChildren($event)"
      (touch)="checkboxGroup.markTouched()"
    >
      <ng-content />
    </df-checkbox>
  `
})
export class DfCheckboxGroupParent {
  private readonly checkboxGroup = inject(ɵDfCheckboxGroupToken);
}
