import {
  booleanAttribute,
  Component,
  computed,
  effect,
  input,
  model,
  numberAttribute,
  output,
  ViewEncapsulation
} from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';
import { DfFormFieldControl, DfSizeableFormFieldControl } from '@design-factory/angular/form-field';
import { DfIcon, ɵstar, ɵstarSolid } from '@design-factory/angular/icon';
import {
  callWidgetFactory,
  numberUndefinedAttribute,
  UseDirective,
  useDirectiveForHost
} from '@design-factory/angular/internals';
import { createRating } from '@design-factory/core/components/rating';

/**
 * Available rating sizes.
 *
 * Supported values: `'sm'`, `'md'`, `'lg'`.
 *
 * @since 22.1
 */
export type DfRatingSize = 'sm' | 'md' | 'lg';

const DF_RATING_I18N_DEFAULTS = {
  ariaLabel: $localize`:@@df.rating.label:Rating`,
  ariaValueText: (value: number, max: number) => $localize`:@@df.rating.value:${value}:value: out of ${max}:max:`
};

/**
 * Rating component for displaying or selecting a value with stars.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-rating',
  encapsulation: ViewEncapsulation.None,
  imports: [DfIcon, UseDirective],
  styles: "@use '@design-factory/components-styles/rating';",
  providers: [{ provide: DfFormFieldControl, useExisting: DfRating }],
  host: {
    class: 'df-rating',
    '[class.df-rating-sm]': `sizeApplied() === 'sm'`,
    '[class.df-rating-lg]': `sizeApplied() === 'lg'`,
    '[class.df-rating-invalid]': 'touchedInvalid()',
    '[attr.id]': 'id()',
    '[attr.aria-describedby]': 'ariaDescribedByApplied()',
    '[attr.aria-required]': 'requiredApplied() || null',
    '[attr.aria-invalid]': 'touchedInvalid() ? "true" : null',
    '(blur)': 'touch.emit()'
  },
  template: `
    @if (showValue()) {
      <span class="df-rating-value">{{ state.value() }}</span>
    }

    @for (fill of state.stars(); track $index) {
      <span class="df-rating-star" [dfUse]="[directives.starDirective, $index]">
        <df-icon class="df-rating-star-icon" [icon]="starIcon" />
        <df-icon class="df-rating-star-icon-filled" [icon]="solidStarIcon" [style.width.%]="fill" />
      </span>
    }
  `
})
export class DfRating extends DfSizeableFormFieldControl implements FormValueControl<number | null> {
  private readonly starIcon = ɵstar;
  private readonly solidStarIcon = ɵstarSolid;

  /**
   * Current rating. This model is synchronized automatically by Angular forms.
   *
   * Values are clamped between `1` and `max`. Decimal values are preserved and rendered as partially filled stars.
   * A `null` form value renders as an empty rating without being written back as `0`.
   * User interaction that clears the rating writes `null`, allowing required validators to treat it as empty.
   * Supports two-way binding with `[(value)]`.
   *
   * @defaultValue `null`
   */
  readonly value = model<number | null>(null);

  /**
   * Maximum rating that can be given.
   *
   * Values are normalized to a non-negative integer.
   *
   * @defaultValue `5`
   */
  readonly max = input<number | undefined>(5, { transform: numberUndefinedAttribute });

  /**
   * If `true`, displays the committed rating value before the stars.
   *
   * @defaultValue `false`
   */
  readonly showValue = input(false, { transform: booleanAttribute });

  /**
   * If `true`, the rating cannot be changed. Unlike `disabled`, this does not override the configured `tabindex`.
   *
   * @defaultValue `false`
   */
  readonly readonly = input(false, { transform: booleanAttribute });

  /**
   * If `true`, the rating cannot be changed and uses `tabindex=-1`.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  /**
   * If `true`, clicking the selected rating clears it and writes `null` to the Angular value model.
   *
   * @defaultValue `false`
   */
  readonly resettable = input(false, { transform: booleanAttribute });

  /**
   * Tab index applied to the rating. Disabled ratings always use `-1`.
   *
   * @defaultValue `0`
   */
  readonly tabindex = input(0, { transform: numberAttribute });

  /**
   * Accessible name applied to the rating.
   *
   * @defaultValue `'Rating'`
   */
  readonly ariaLabel = input<string>(undefined, { alias: 'aria-label' });

  /**
   * IDs of elements that label the rating.
   *
   * When set, this value takes precedence over `aria-label` in the accessibility tree.
   */
  // eslint-disable-next-line @angular-eslint/no-input-rename -- Exposes the native ARIA attribute name.
  readonly ariaLabelledBy = input<string>(undefined, { alias: 'aria-labelledby' });

  /**
   * Returns the value for the `aria-valuetext` attribute.
   *
   * The function receives the currently exposed value, including a hover preview, and the normalized maximum value.
   *
   * @param value - Current value exposed to assistive technologies.
   * @param max - Normalized maximum rating value.
   *
   * @defaultValue `(value, max) => `${value} out of ${max}``
   */
  readonly ariaValueText = input<(value: number, max: number) => string>();

  /** Emitted when the rating loses focus. Angular forms use it to mark the control as touched. */
  readonly touch = output<void>();

  /** Emitted with the previewed integer value when the user enters a star on an interactive rating. */
  readonly hover = output<number>();

  /** Emitted with the last previewed value, or the committed value when there is no preview, when the pointer leaves. */
  readonly leave = output<number>();

  /** Consumer-provided `aria-labelledby` takes precedence over an associated DF label. */
  private readonly ariaLabelledByApplied = computed(() => this.ariaLabelledBy() ?? this.associatedLabelId() ?? '');

  private readonly widget = callWidgetFactory(createRating, {
    defaultConfig: DF_RATING_I18N_DEFAULTS,
    events: {
      onHover: (value) => this.hover.emit(value),
      onLeave: (value) => this.leave.emit(value)
    }
  });

  /** Access to the core widget state. */
  private readonly state = this.widget.state;

  /** Access to the core widget directives. */
  private readonly directives = this.widget.directives;

  constructor() {
    super();
    useDirectiveForHost(this.directives.containerDirective);

    effect(() => {
      const value = this.value() ?? 0;
      this.widget.patch({
        value,
        max: this.max(),
        readonly: this.readonly(),
        disabled: this.disabled(),
        resettable: this.resettable(),
        tabindex: this.tabindex(),
        ariaLabel: this.ariaLabel(),
        ariaLabelledBy: this.ariaLabelledByApplied(),
        ariaValueText: this.ariaValueText()
      });
    });
    effect(() => {
      this.value.set(this.state.value() || null);
    });
  }
}
