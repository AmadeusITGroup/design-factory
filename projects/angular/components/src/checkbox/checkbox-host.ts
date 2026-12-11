import {
  booleanAttribute,
  computed,
  Directive,
  ElementRef,
  inject,
  input,
  linkedSignal,
  model,
  output,
  signal
} from '@angular/core';
import { type FormCheckboxControl } from '@angular/forms/signals';
import { DfFormFieldControl, DfSizeableFormFieldControl } from '@design-factory/angular/form-field';
import { suppressInitialTransition } from '@design-factory/angular/internals';
import { ɵDfCheckboxGroupToken } from './checkbox-group-context';

/**
 * Shared form-control behavior for checkbox renderers.
 *
 * @since 22.1
 * @internal
 */
@Directive({
  providers: [{ provide: DfFormFieldControl, useExisting: ɵDfCheckboxHost }],
  host: {
    '[attr.id]': 'null',
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null'
  }
})
export class ɵDfCheckboxHost extends DfSizeableFormFieldControl implements FormCheckboxControl {
  /** Whether the checkbox is selected. */
  readonly checked = model(false);

  /** Whether the checkbox displays its indeterminate state. */
  readonly indeterminate = input(false, { transform: booleanAttribute });

  /** Whether the checkbox is disabled. */
  readonly disabled = input(false, { transform: booleanAttribute });

  /** Emits when the checkbox loses focus. */
  readonly touch = output<void>();

  /** Accessible name for the internal checkbox when no visible label is available. */
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });

  /** IDs of elements that label the internal checkbox. */
  readonly ariaLabelledby = input<string | null>(null, { alias: 'aria-labelledby' });

  private readonly checkboxGroup = inject(ɵDfCheckboxGroupToken, { optional: true });

  /** Reference to the internal native input directive, used to delegate focus. */
  readonly inputDirective = signal<ɵDfCheckboxHostInput | null>(null);

  /** Resolved visual size, including any enclosing form-field size. */
  readonly effectiveSize = this.sizeApplied;

  /** Whether the internal native checkbox is disabled. */
  readonly effectiveDisabled = computed(() => this.disabled() || this.checkboxGroup?.disabled() || false);

  /** Whether the checkbox should display its invalid state. */
  readonly effectiveTouchedInvalid = computed(
    () => this.touchedInvalid() || this.checkboxGroup?.childrenInvalid() || false
  );

  /** Whether an enclosing standalone `df-label` supplements this checkbox's accessible name. */
  readonly hasAssociatedLabel = computed(() => !this.checkboxGroup && !!this.associatedLabelId());

  /** ID of the rendered checkbox content label. */
  readonly contentId = computed(() => `${this.id()}-content`);

  /** Explicit or composed accessible-name IDs applied to the internal checkbox. */
  readonly ariaLabelledbyApplied = computed(() => {
    if (this.ariaLabelledby()) {
      return this.ariaLabelledby();
    }
    return this.hasAssociatedLabel() ? `${this.associatedLabelId()} ${this.contentId()}` : null;
  });

  /** Effective indeterminate state, cleared after user interaction. */
  readonly indeterminateApplied = linkedSignal(() => this.indeterminate());

  /** Whether the renderer should display its local mandatory indicator. */
  readonly showMandatoryIndicator = computed(() => this.requiredApplied() && !this.formField?.['label']());

  /** Whether the native checkbox is required. */
  readonly effectiveRequired = this.requiredApplied;

  /** IDs applied to the native checkbox's aria-describedby attribute. */
  readonly effectiveAriaDescribedBy = this.ariaDescribedByApplied;

  constructor() {
    super();
    suppressInitialTransition();
  }

  /** Moves focus to the internal native checkbox input. */
  focus(options?: FocusOptions): void {
    this.inputDirective()?.focus(options);
  }

  /** Updates selection and clears indeterminate state after a native input change. */
  handleChange(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.indeterminateApplied.set(false);
    this.checked.set(checked);
  }

  /** Emits touch after the native checkbox loses focus. */
  handleBlur(): void {
    this.touch.emit();
  }
}

/**
 * Native input bindings shared by checkbox renderers.
 *
 * @since 22.1
 * @internal
 */
@Directive({
  selector: 'input[type=checkbox][dfCheckboxHostInput]',
  host: {
    '[id]': 'checkboxHost.id()',
    '[checked]': 'checkboxHost.checked()',
    '[indeterminate]': 'checkboxHost.indeterminateApplied()',
    '[disabled]': 'checkboxHost.effectiveDisabled()',
    '[required]': 'checkboxHost.effectiveRequired()',
    '[attr.aria-label]': 'checkboxHost.ariaLabel() || null',
    '[attr.aria-labelledby]': 'checkboxHost.ariaLabel() ? null : checkboxHost.ariaLabelledbyApplied()',
    '[attr.aria-describedby]': 'checkboxHost.effectiveAriaDescribedBy()',
    '[attr.aria-invalid]': 'checkboxHost.effectiveTouchedInvalid() ? "true" : null',
    '(change)': 'checkboxHost.handleChange($event)',
    '(blur)': 'checkboxHost.handleBlur()'
  }
})
export class ɵDfCheckboxHostInput {
  private readonly checkboxHost = inject(ɵDfCheckboxHost);
  private readonly inputRef = inject(ElementRef<HTMLInputElement>);

  constructor() {
    this.checkboxHost.inputDirective.set(this);
  }

  /** Moves focus to the native checkbox input. */
  focus(options?: FocusOptions): void {
    this.inputRef.nativeElement.focus(options);
  }
}
