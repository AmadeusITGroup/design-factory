import { booleanAttribute, computed, Directive, inject, input, signal } from '@angular/core';
import { AbstractControl, NgControl } from '@angular/forms';
import { generateId } from '@design-factory/core/utils/id';
import { DfFormField } from './form-field';
import { DfLabel } from './label';

/**
 * A component that delegates form-field behavior to another control instance.
 *
 * @since 22.1
 */
export interface DfFormFieldControlReference {
  readonly formFieldControl: DfFormFieldControl;
}

/**
 * Base class for controls that integrate with {@link DfFormField}.
 *
 * Extending controls inherit form integration for required state, validation state,
 * labels, hints, and errors.
 *
 * @since 22.1
 */
@Directive()
export abstract class DfFormFieldControl {
  /**
   * The unique ID applied to the control element.
   *
   * @defaultValue `'dfId-[number]'`
   */
  readonly id = input(generateId());

  /** The Angular forms control attached to this element, when present. */
  protected readonly ngControl = inject(NgControl, { optional: true, self: true });
  /**
   * The Angular forms control representing this form-field control.
   *
   * Direct Signal Forms `[formField]` bindings provide a compatibility `NgControl`; group controls
   * override this for a same-host Reactive Forms `ControlContainer`.
   *
   * @internal
   */
  protected validationControl(): AbstractControl | null {
    return this.ngControl?.control ?? null;
  }

  /**
   * Whether the control is required.
   *
   * When omitted, the value is inferred from the attached Angular forms control.
   */
  readonly required = input(undefined as unknown as boolean, { transform: booleanAttribute });

  protected readonly requiredApplied = computed(
    () => this.required() ?? (this.ngControl?.['isRequired'] as boolean | undefined) ?? false
  );

  protected readonly formField = inject(DfFormField, { optional: true });
  /**
   * IDs of elements that describe the control.
   *
   * IDs contributed by a parent form field are appended to this value.
   */
  // eslint-disable-next-line @angular-eslint/no-input-rename -- Exposes the native ARIA attribute name.
  readonly ariaDescribedBy = input<string>(undefined, { alias: 'aria-describedby' });

  /**
   * IDs of the visible errors and hints that describe the control.
   *
   * Extending controls should expose these IDs through `aria-describedby`.
   */
  protected readonly ariaDescribedByApplied = computed(
    () => [this.ariaDescribedBy(), ...(this.formField?.['describedByIds']() ?? [])].filter(Boolean).join(' ') || null
  );

  /**
   * By default, the control will show as error when it is in a touched state.
   * This input allows the control to show as error even when it is untouched.
   *
   * @defaultValue `false`
   */
  readonly alwaysShowInvalid = input(false, { transform: booleanAttribute });

  /**
   * Active validation error codes.
   *
   * @internal
   */
  protected readonly validationErrorCodes = computed(() => {
    const control = this.validationControl();
    if ((control?.['statusReactive']?.() ?? control?.status) !== 'INVALID') {
      return {};
    }
    return control?.errors ?? {};
  });
  /**
   * Whether the attached Angular forms control is both touched and invalid.
   */
  readonly touchedInvalid = computed<boolean>(() => {
    const control = this.validationControl();
    if (!control) {
      return false;
    }
    return (
      (control['statusReactive']?.() ?? control.status) === 'INVALID' &&
      (this.alwaysShowInvalid() || (control['touchedReactive']?.() ?? control.touched))
    );
  });

  private readonly label = signal<DfLabel | undefined>(undefined);

  /**
   * The ID of the directly associated label or the parent form field label.
   */
  protected readonly associatedLabelId = computed(
    () => this.label()?.id() ?? this.formField?.['label']()?.id() ?? undefined
  );

  /**
   * The size of the control, either explicitly set or inherited from the parent form field.
   */
  protected readonly sizeApplied = computed<'sm' | 'md' | 'lg'>(() => 'md');

  /**
   * Whether labels should use native `for` association for this control.
   */
  protected readonly labelAssociatedThroughFor: boolean = false;
}

/**
 * Base class for controls that integrate with {@link DfFormField} and support sizing.
 *
 * Extending controls inherit form integration for required state, sizing, validation state,
 * labels, hints, and errors.
 *
 * @since 22.1
 */
@Directive()
export abstract class DfSizeableFormFieldControl extends DfFormFieldControl {
  /**
   * The control size.
   *
   * When omitted, the value is inherited from the parent form field.
   */
  readonly size = input<'sm' | 'md' | 'lg'>();

  protected override readonly sizeApplied = computed(() => this.size() ?? this.formField?.['sizeApplied']() ?? 'md');
}
