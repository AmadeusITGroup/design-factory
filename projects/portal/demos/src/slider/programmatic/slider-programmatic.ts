import { Component, signal } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';
import { DfSlider } from '@design-factory/angular/slider';
import { DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-slider-programmatic',
  templateUrl: './slider-programmatic.html',
  imports: [DfIconButton, DfSlider, DfLabel]
})
export class DfDemoSliderProgrammatic {
  readonly volume = signal(50);
  readonly min = 0;
  readonly max = 100;

  /**
   * Clamp before writing. The slider corrects an out-of-range value only when the core widget's own clamped state
   * changes, so a write that stays pinned at a bound (for example stepping past max while already at max) is not
   * corrected and the model can run past the bound.
   */
  stepVolume(delta: number): void {
    this.volume.update((value) => Math.min(this.max, Math.max(this.min, value + delta)));
  }
}
