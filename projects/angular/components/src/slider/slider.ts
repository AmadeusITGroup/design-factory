import { Component, effect, input, model } from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';
import { DfFormFieldControl } from '@design-factory/angular/form-field';
import { callWidgetFactory, UseDirective } from '@design-factory/angular/internals';
import { createSlider } from '@design-factory/core/components/slider';
import { DF_SLIDER_I18N_DEFAULTS, DfSliderBase } from './slider.base';

/**
 * import type { DfLabel } from '@design-factory/angular/form-field';
 */
/**
 * Slider component for selecting one value.
 *
 * Use `DfRangeSlider` when the control needs multiple handles.
 *
 * @since 22.1.0
 */
@Component({
  selector: 'df-slider',
  imports: [UseDirective],
  providers: [{ provide: DfFormFieldControl, useExisting: DfSlider }],
  host: {
    '[attr.id]': 'id()',
    '[class.df-slider-sm]': 'sizeApplied() === "sm"',
    '[class.df-slider-lg]': 'sizeApplied() === "lg"'
  },
  templateUrl: './slider.html'
})
export class DfSlider extends DfSliderBase implements FormValueControl<number> {
  /**
   * Current slider value.
   *
   * @defaultValue `0`
   */
  readonly value = model(0);

  /**
   * ID of an existing element that labels the slider's handle.
   *
   * When omitted, an associated {@link DfLabel} or parent {@link DfFormField} label is used.
   */
  readonly ariaLabelledBy = input<string>();

  protected override handleAriaLabelledBy(): string | undefined {
    return this.ariaLabelledBy() ?? this.associatedLabelId();
  }

  constructor() {
    super(
      callWidgetFactory(createSlider, {
        defaultConfig: {
          ...DF_SLIDER_I18N_DEFAULTS
        }
      })
    );
    effect(() => {
      this.widget.patch({ values: [this.value() ?? 0] });
    });
    effect(() => {
      this.value.set(this.state.values()[0] ?? 0);
    });
  }
}
