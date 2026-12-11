import { booleanAttribute, Component, effect, input, model, numberAttribute } from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';
import { DfFormFieldControl } from '@design-factory/angular/form-field';
import { callWidgetFactory, UseDirective } from '@design-factory/angular/internals';
import { createSlider } from '@design-factory/core/components/slider';
import { DF_SLIDER_I18N_DEFAULTS, DfSliderBase } from './slider.base';

/**
 * import type { DfSlider } from './slider';
 * import type { DfLabel } from '@design-factory/angular/form-field';
 */
/**
 * Signal forms type `min` and `max` validator metadata as the control value. That does not match the numeric bounds
 * of an array-valued range slider.
 */
type DfRangeSliderFormValueControl = Omit<FormValueControl<number[]>, 'min' | 'max'>;

const arraysEqual = (a: number[], b: number[]) =>
  a.length === b.length && a.every((value, index) => value === b[index]);

/**
 * Slider component for selecting a range or multiple values.
 *
 * @since 22.1.0
 */
@Component({
  selector: 'df-range-slider',
  imports: [UseDirective],
  providers: [{ provide: DfFormFieldControl, useExisting: DfRangeSlider }],
  host: {
    '[attr.id]': 'id()',
    '[class.df-slider-sm]': 'sizeApplied() === "sm"',
    '[class.df-slider-lg]': 'sizeApplied() === "lg"'
  },
  templateUrl: './slider.html'
})
export class DfRangeSlider extends DfSliderBase implements DfRangeSliderFormValueControl {
  /**
   * Current range values.
   *
   * @defaultValue `[0]`
   */
  readonly value = model<number[]>([0]);

  /**
   * Returns the ID of an existing element that labels the handle at the given sorted index.
   *
   * Unlike {@link DfSlider.ariaLabelledBy}, this has no fallback to an associated {@link DfLabel}: one label
   * cannot describe multiple handles without giving them all the same accessible name. An associated label
   * instead describes the slider as a whole, the way `aria-labelledby` on a `role="radiogroup"` does.
   *
   * @param sortedIndex - Index of the handle in the sorted list.
   */
  readonly ariaLabelledBy = input<(sortedIndex: number) => string>();

  protected override handleAriaLabelledBy(sortedIndex: number): string | undefined {
    return this.ariaLabelledBy()?.(sortedIndex);
  }

  /**
   * Minimum distance between two handle values.
   * When set to `0`, no minimum distance constraint is applied.
   *
   * @defaultValue `0`
   */
  readonly minRange = input(0, { transform: numberAttribute });

  /**
   * Maximum distance between two handle values.
   * When set to `0`, no maximum distance constraint is applied.
   *
   * @defaultValue `0`
   */
  readonly maxRange = input(0, { transform: numberAttribute });

  /**
   * When `true`, moving a handle can push or pull neighboring handles to keep the allowed range.
   *
   * @defaultValue `false`
   */
  readonly pushRange = input(false, { transform: booleanAttribute });

  constructor() {
    super(
      callWidgetFactory(createSlider, {
        defaultConfig: {
          ...DF_SLIDER_I18N_DEFAULTS
        }
      })
    );
    effect(() => {
      this.widget.patch({
        values: this.value() ?? [0],
        minRange: this.minRange(),
        maxRange: this.maxRange(),
        pushRange: this.pushRange()
      });
    });
    effect(() => {
      const value = this.value();
      if (value == null || !arraysEqual(value, this.state.values())) {
        this.value.set([...this.state.values()]);
      }
    });
  }
}
