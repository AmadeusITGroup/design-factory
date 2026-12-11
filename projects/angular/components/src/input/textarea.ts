import {
  booleanAttribute,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  model,
  output,
  ViewEncapsulation
} from '@angular/core';
import { DfFormFieldControl } from '@design-factory/angular/form-field';
import { FormValueControl } from '@angular/forms/signals';
/**
 * @import { DfFormField } from '@design-factory/angular/form-field';
 */

/**
 * The textarea component, used to create an textarea field.
 *
 * It can be used as a standalone component or as a form field control within a {@link DfFormField} component.
 *
 * @since 22.1
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'textarea[dfTextArea]',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'df-textarea',
    '[class.df-textarea-invalid]': 'touchedInvalid()',
    '[attr.id]': 'id()',
    '[attr.aria-describedby]': 'ariaDescribedByApplied()',
    '[attr.aria-required]': 'requiredApplied() || null',
    '[attr.aria-invalid]': 'touchedInvalid() ? "true" : null',
    '[class.df-textarea-sm]': 'sizeApplied() === "sm"',
    '[class.df-textarea-lg]': 'sizeApplied() === "lg"',
    '[value]': 'value()',
    '(input)': 'value.set($any($event).target.value)',
    '[attr.readonly]': 'readonly() || null',
    '[attr.disabled]': 'disabled() || null',
    '(blur)': 'touch.emit()'
  },
  styles: "@use '@design-factory/components-styles/textarea';",
  template: '',
  providers: [{ provide: DfFormFieldControl, useExisting: DfTextArea }]
})
export class DfTextArea extends DfFormFieldControl implements FormValueControl<string> {
  protected override readonly labelAssociatedThroughFor = true;

  /**
   * Value of the input field.
   */
  readonly value = model('');

  private readonly textAreaElement = inject<ElementRef<HTMLTextAreaElement>>(ElementRef).nativeElement;

  /**
   * Whether the input field is disabled.
   */
  readonly disabled = input(false, { transform: booleanAttribute });
  /**
   * Whether the input field is readonly.
   */
  readonly readonly = input(false, { transform: booleanAttribute });

  /**
   * Event emitted when the input field is blurred. Used to mark the form control as touched.
   */
  readonly touch = output<void>();

  /**
   * The control size.
   *
   * When omitted, the value is inherited from the parent form field.
   */
  readonly dfSize = input<'sm' | 'md' | 'lg'>();

  /**
   * The explicit size, the parent form field size, or `'md'` when neither is defined.
   */
  protected override readonly sizeApplied = computed(() => this.dfSize() ?? this.formField?.['sizeApplied']() ?? 'md');

  /**
   * Utility method to focus the input field. This can be used to programmatically focus the input field from outside the component.
   */
  focus() {
    this.textAreaElement.focus();
  }
}
