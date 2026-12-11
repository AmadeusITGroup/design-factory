import { computed, Directive, input } from '@angular/core';
import { DfFormFieldControl, DfSizeableFormFieldControl } from '@design-factory/angular/form-field';

/**
 * Internal form-field behavior for {@link DfCheckboxButtonGroup}.
 *
 * @internal
 */
@Directive({
  providers: [{ provide: DfFormFieldControl, useExisting: ɵDfCheckboxButtonGroupHost }]
})
export class ɵDfCheckboxButtonGroupHost extends DfSizeableFormFieldControl {
  /** The effective button size, including an enclosing form-field size. @internal */
  readonly effectiveSize = this.sizeApplied;

  /** Accessible name for the checkbox button group. */
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });

  /** IDs of elements that label the checkbox button group. */
  readonly ariaLabelledby = input<string | null>(null, { alias: 'aria-labelledby' });

  /** Resolved accessible name IDs, including an enclosing form-field label. @internal */
  readonly effectiveAriaLabelledby = computed(() =>
    this.ariaLabel() ? null : (this.ariaLabelledby() ?? this.associatedLabelId() ?? null)
  );

  /** Resolved IDs for form-field hints and errors. @internal */
  readonly effectiveAriaDescribedBy = this.ariaDescribedByApplied;
}
