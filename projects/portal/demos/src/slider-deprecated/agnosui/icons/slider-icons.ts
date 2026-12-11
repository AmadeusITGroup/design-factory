import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';
import { DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-slider-deprecated-icons',
  templateUrl: './slider-icons.html',
  imports: [SliderComponent, ReactiveFormsModule, DfIconButton]
})
export class AuSliderDeprecatedIcons {
  readonly zoomControl = new FormControl([50]);
  readonly soundControl = new FormControl([50]);
  readonly ariaLabelledByZoom = () => `labelInputZoomIcon`;
  readonly ariaLabelledBySound = () => `labelInputSoundIcon`;

  change(formControl: FormControl, value: number) {
    formControl.setValue(Number(formControl.value) + value);
  }
}
