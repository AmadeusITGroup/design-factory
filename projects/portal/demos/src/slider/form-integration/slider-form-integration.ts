import { Component, signal } from '@angular/core';
import { apply, form, FormField, max, min } from '@angular/forms/signals';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfNumberInput } from '@design-factory/angular/input';
import { DfRangeSlider, DfSlider, rangeBounds } from '@design-factory/angular/slider';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-slider-form-integration',
  templateUrl: './slider-form-integration.html',
  imports: [DfLabel, DfNumberInput, DfRangeSlider, DfSeparator, DfSlider, FormField]
})
export class DfDemoSliderFormIntegration {
  private readonly volumeModel = signal({ volume: 50 });
  private readonly rangeModel = signal({ price: [20, 80] });

  /**
   * The `min` and `max` validators are forwarded to the slider bounds, so the slider and the number input share a
   * single field with no synchronization code. A value typed outside the bounds is pulled back to the nearest bound.
   */
  readonly volumeForm = form(this.volumeModel, (path) => {
    min(path.volume, 0);
    max(path.volume, 100);
  });

  /** `min` and `max` only accept numeric fields, so a range field uses `rangeBounds` to publish the same bounds. */
  readonly priceForm = form(this.rangeModel, (path) => {
    apply(
      path.price,
      rangeBounds(() => ({ min: 0, max: 100 }))
    );
  });

  readonly priceAriaLabel = (index: number) => (index === 0 ? 'Minimum price' : 'Maximum price');
}
