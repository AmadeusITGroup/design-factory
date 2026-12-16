import {
  booleanAttribute,
  computed,
  contentChildren,
  Directive,
  ElementRef,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { DfFormFieldControl, DfSizeableFormFieldControl } from '@design-factory/angular/form-field';
import { generateId } from '@design-factory/core/utils/id';

/**
 * Internal host behavior for DF radio group.
 *
 * @since 22.1
 * @internal
 */
@Directive({
  providers: [{ provide: DfFormFieldControl, useExisting: ɵDfRadioGroupHost }],
  host: {
    role: 'radiogroup',
    '[attr.id]': 'id() || null',
    '[attr.aria-labelledby]': 'associatedLabelId() || null',
    '[attr.aria-describedby]': 'ariaDescribedByApplied()',
    '[attr.aria-required]': 'requiredApplied() || null',
    '[attr.aria-invalid]': 'touchedInvalid() ? "true" : null'
  }
})
export class ɵDfRadioGroupHost<TValue = unknown>
  extends DfSizeableFormFieldControl
  implements FormValueControl<TValue>
{
  /**
   * Expose sizeApplied from DfFormFieldControl as effectiveSize.
   */
  readonly effectiveSize = this.sizeApplied;

  /**
   * The selected value of the group. Matches the `value` input of the selected `df-radio` item.
   *
   * Defaults to `undefined`, cast to `TValue`.
   */
  readonly value = model(undefined as TValue);

  /**
   * The `name` attribute shared by the internal `<input>` of every `df-radio` item in the group.
   * Native radio grouping (arrow-key navigation, single tab stop) relies on this being shared.
   *
   * @defaultValue `'dfId-[number]'`
   */
  readonly name = input(generateId());

  /**
   * Disabled state of the group. Disables every item. To disable a single option, set `disabled`
   * on that radio item.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  /**
   * Emitted when the group loses focus. Marks the bound field as touched.
   */
  readonly touch = output<void>();

  /**
   * The `df-radio` items currently projected into the group. Uses `descendants: true` since
   * `df-radio` items are not always direct children (e.g. legacy markup migrated automatically
   * may leave wrapper elements in between).
   */
  private readonly radioElements = contentChildren<ɵDfRadioHost<TValue>>(
    forwardRef(() => ɵDfRadioHost),
    {
      descendants: true
    }
  );

  /**
   * Moves focus to the selected item, or to the first enabled item if none is selected. Does
   * nothing if the group is disabled.
   */
  focus(options?: FocusOptions): void {
    if (this.disabled()) {
      return;
    }
    const value = this.value();
    let firstEnabledRadio: ɵDfRadioHost<TValue> | null = null;
    for (const radio of this.radioElements()) {
      if (!radio.disabled()) {
        firstEnabledRadio ??= radio;
        if (radio.value() === value) {
          radio.focus(options);
          return;
        }
      }
    }
    firstEnabledRadio?.focus(options);
  }

  /**
   * Selects the given value. Called by a `df-radio` item when the user selects it.
   */
  setValue(value: TValue): void {
    this.value.set(value);
  }

  /**
   * Marks the group as touched and emits `touch`. Called by a `df-radio` item's internal input on
   * blur.
   */
  handleTouched(): void {
    this.touch.emit();
  }
}

/**
 * Internal host behavior for DF radio.
 *
 * @since 22.1
 * @internal
 */
@Directive({
  host: {
    '[attr.id]': 'null',
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null'
  }
})
export class ɵDfRadioHost<TValue = unknown> {
  /**
   * ID of the internal `<input>` element.
   *
   * @defaultValue `'dfId-[number]'`
   */
  readonly id = input(generateId());

  /**
   * Accessible name applied to the internal `<input>` via `aria-label`.
   *
   * @defaultValue `null`
   */
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });

  /**
   * Accessible name applied to the internal `<input>` via `aria-labelledby`.
   *
   * @defaultValue `null`
   */
  readonly ariaLabelledby = input<string | null>(null, { alias: 'aria-labelledby' });

  /**
   * The value this radio button represents.
   *
   * When selected, this value becomes the parent radio group value.
   */
  readonly value = input.required<TValue>();

  /**
   * If `true`, disables only this option. Independent of the group disabled state driven by the
   * parent radio group.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  /**
   * The parent radio group, providing the group's selection state and disabled state.
   */
  readonly group = inject(ɵDfRadioGroupHost<TValue>);

  /**
   * Reference to the internal ɵDfRadioHostInput element, used to delegate `focus()`.
   */
  readonly inputDirective = signal<ɵDfRadioHostInput<TValue> | null>(null);

  /**
   * Whether this item is the group's currently selected value.
   */
  readonly effectiveChecked = computed(() => this.group.value() === this.value());

  /**
   * Whether this item is disabled, either through its own `disabled` input or through the group's
   * disabled state.
   */
  readonly effectiveDisabled = computed(() => this.disabled() || this.group.disabled());

  /**
   * Handles a native `change` event on the internal `<input>` by selecting this item's value in
   * the parent group.
   */
  handleChange(): void {
    this.group.setValue(this.value());
  }

  /**
   * Moves focus to the internal `<input>` element.
   */
  focus(options?: FocusOptions): void {
    this.inputDirective()?.focus(options);
  }
}

/**
 * Internal host behavior for DF radio input.
 *
 * @since 22.1
 * @internal
 */
@Directive({
  selector: 'input[type=radio][dfRadioInput]',
  host: {
    '[id]': 'radioHost.id()',
    '[attr.aria-label]': 'radioHost.ariaLabel() || null',
    '[attr.aria-labelledby]': 'radioHost.ariaLabelledby() || null',
    '[name]': 'radioHost.group.name()',
    '[checked]': 'radioHost.effectiveChecked()',
    '[disabled]': 'radioHost.effectiveDisabled()',
    '(change)': 'radioHost.handleChange()',
    '(blur)': 'radioHost.group.handleTouched()'
  }
})
export class ɵDfRadioHostInput<TValue = unknown> {
  private readonly radioHost = inject(ɵDfRadioHost<TValue>);
  private readonly inputRef = inject(ElementRef<HTMLInputElement>);

  constructor() {
    // Set the input directive signal in the host so that the host can call focus() on it.
    this.radioHost.inputDirective.set(this);
  }

  /**
   * Moves focus to this element.
   */
  focus(options?: FocusOptions): void {
    this.inputRef.nativeElement.focus(options);
  }
}
