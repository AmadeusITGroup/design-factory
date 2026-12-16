import {
  Component,
  computed,
  contentChild,
  contentChildren,
  forwardRef,
  input,
  ViewEncapsulation
} from '@angular/core';
import { DfFormFieldControl } from './form-field-control';
import { DfLabel } from './label';
import { DfError } from './error';
import { DfHint } from './hint';

/**
 * The form field component, used to wrap a form field control and its associated label, hints, and error messages.
 *
 * It accepts the following content:
 * - `df-label`: to define the label of the form field through a {@link DfLabel} component. The label is optional but recommended for accessibility reasons.
 * - `df-hint`: to define a hint for the form field control through a {@link DfHint} component. Multiple hints can be provided.
 * - `df-error`: to define an error message for the form field control through a {@link DfError} component. Multiple error messages can be provided.
 * - Any form field control component (e.g., `df-input`, `df-select`, etc.) that implements the {@link DfFormFieldControl} interface.
 *
 * The form field component is responsible for associating the label, hints, and error messages with the form field control using ARIA attributes.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-form-field',
  host: {
    class: 'df-form-field',
    '[class.df-form-field-horizontal]': "orientation() === 'horizontal'",
    '[class.df-form-field-sm]': "sizeApplied() === 'sm'",
    '[class.df-form-field-lg]': "sizeApplied() === 'lg'"
  },
  template: `
    <ng-content />
    @if (errors().length || hints().length) {
      <div aria-atomic="true" aria-live="polite" class="df-form-field-feedback">
        <ng-content select="df-error" />
        @if (hints().length) {
          <div>
            <ng-content select="df-hint" />
          </div>
        }
      </div>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/form-field'"
})
export class DfFormField {
  /**
   * The orientation of the form field.
   *
   * @defaultValue `'vertical'`
   */
  readonly orientation = input<'horizontal' | 'vertical'>('vertical');

  /**
   * The size of the form field.
   */
  readonly size = input<'sm' | 'md' | 'lg'>();
  // TODO: probably allow the possibility to set the size on a global form
  private readonly sizeApplied = computed(() => this.size() ?? 'md');

  private readonly label = contentChild(DfLabel);
  private readonly fieldControl = contentChild.required<DfFormFieldControl>(forwardRef(() => DfFormFieldControl));

  private readonly errors = contentChildren(DfError);
  private readonly hints = contentChildren(DfHint);

  private readonly describedByIds = computed(() => [
    ...this.errors()
      .filter((error) => error['showError']())
      .map((error) => error.id()),
    ...this.hints().map((hint) => hint.id())
  ]);
}
