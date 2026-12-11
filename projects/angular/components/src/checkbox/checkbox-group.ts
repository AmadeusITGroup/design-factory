import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  contentChild,
  contentChildren,
  inject,
  input,
  model,
  output,
  ViewEncapsulation
} from '@angular/core';
import { AbstractControl, ControlContainer } from '@angular/forms';
import { FormValueControl } from '@angular/forms/signals';
import { DfFormFieldControl, DfSizeableFormFieldControl } from '@design-factory/angular/form-field';
import { ɵDfCheckboxHost } from './checkbox-host';
import { ɵDfCheckboxGroupToken } from './checkbox-group-context';
import { DfCheckboxGroupParent } from './checkbox-group-parent';

/**
 * @import { DfFormField } from '@design-factory/angular/form-field';
 * @import { DfLabel } from '@design-factory/angular/form-field';
 */

/**
 * A labelled checkbox group control for use inside {@link DfFormField}.
 *
 * Place a {@link DfLabel} alongside the group in the parent form field. The group uses
 * `role="group"` and receives its accessible name through `aria-labelledby`; the parent form field
 * owns hint and error rendering and contributes their IDs through `aria-describedby`.
 *
 * Project a {@link DfCheckboxGroupParent} before child `DfCheckbox` controls to render a select-all
 * checkbox. The group derives its checked and indeterminate states from projected child controls and
 * writes a select-all change through their normal checkbox models. Bind aggregate validation with `[formField]`
 * for Signal Forms or `formGroupName` for a nested Reactive Forms group.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-checkbox-group',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/checkbox-group';",
  providers: [
    { provide: DfFormFieldControl, useExisting: DfCheckboxGroup },
    { provide: ɵDfCheckboxGroupToken, useExisting: DfCheckboxGroup }
  ],
  host: {
    role: 'group',
    class: 'df-checkbox-group',
    '[class.df-checkbox-group-sm]': `sizeApplied() === 'sm'`,
    '[class.df-checkbox-group-lg]': `sizeApplied() === 'lg'`,
    '[class.df-checkbox-group-invalid]': 'touchedInvalid()',
    '[class.df-checkbox-group-disabled]': 'disabled()',
    '[attr.id]': 'id() || null',
    '[attr.aria-labelledby]': 'associatedLabelId() || null',
    '[attr.aria-describedby]': 'ariaDescribedByApplied()',
    '[attr.aria-required]': 'requiredApplied() || null',
    '[attr.aria-invalid]': 'touchedInvalid() ? "true" : null'
  },
  template: `
    <ng-content select="df-checkbox-group-parent" />
    <ng-template #checkboxes>
      <ng-content select="df-checkbox" />
    </ng-template>
    @if (checkboxGroupParent()) {
      <div class="df-nested-checkboxes">
        <ng-container [ngTemplateOutlet]="checkboxes" />
      </div>
    } @else {
      <ng-container [ngTemplateOutlet]="checkboxes" />
    }
  `,
  imports: [NgTemplateOutlet]
})
export class DfCheckboxGroup extends DfSizeableFormFieldControl implements FormValueControl<Record<string, boolean>> {
  /**
   * Aggregate checkbox values bound through Angular Signal Forms.
   *
   * Bind this to the same object path that owns group-level validation while binding each projected
   * checkbox to one of that object's boolean fields.
   */
  readonly value = model<Record<string, boolean>>({});

  /** Emits when an option checkbox loses focus. */
  readonly touch = output<void>();

  private readonly reactiveGroup = inject(ControlContainer, { self: true, optional: true });

  /** Whether this group-level validation state should be applied to projected checkboxes. */
  private readonly childrenInvalid = computed(() => this.touchedInvalid());

  /**
   * Disables projected Design Factory checkbox controls.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  /** All projected descendant option checkboxes coordinated by this group. */
  private readonly checkboxes = contentChildren(ɵDfCheckboxHost, { descendants: true });

  private readonly checkboxGroupParent = contentChild(DfCheckboxGroupParent);

  private readonly childSelection = computed(() => this.checkboxes().map((checkbox) => checkbox.checked()));

  /** Whether every projected child checkbox is selected. */
  private readonly allChildrenChecked = computed(() => {
    const values = this.childSelection();
    return values.length > 0 && values.every(Boolean);
  });

  /** Whether some, but not all, projected child checkboxes are selected. */
  private readonly indeterminate = computed(() => {
    const values = this.childSelection();
    return values.some(Boolean) && !values.every(Boolean);
  });

  /** Sets every projected child checkbox selection. */
  protected setAllChildren(checked: boolean): void {
    this.checkboxes().forEach((checkbox) => checkbox.checked.set(checked));
  }

  /** Marks the aggregate form field or reactive group as touched. */
  protected markTouched(): void {
    this.reactiveGroup?.control?.markAsTouched();
    this.touch.emit();
  }

  protected override validationControl(): AbstractControl | null {
    return this.reactiveGroup?.control ?? super.validationControl();
  }
}
