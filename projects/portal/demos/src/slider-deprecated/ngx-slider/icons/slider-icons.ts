import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DfSliderModule } from '@design-factory/design-factory/slider';

@Component({
  selector: 'df-demo-old-slider-icons',
  templateUrl: './slider-icons.html',
  imports: [DfSliderModule, ReactiveFormsModule]
})
export class NgbdSliderIcons {
  zoomSlider = {
    control: new FormControl(50),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      hideLimitLabels: true,
      hidePointerLabels: true,
      ariaLabelledBy: 'labelInputZoomIcon',
      ariaLabel: undefined, // needs to be set to `undefined` for arialLabeledBy to work
      animate: false
    }
  };

  soundSlider = {
    control: new FormControl(50),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      hideLimitLabels: true,
      hidePointerLabels: true,
      ariaLabelledBy: 'labelInputSoundIcon',
      ariaLabel: undefined, // needs to be set to `undefined` for arialLabeledBy to work
      animate: false
    }
  };

  change(formControl: FormControl, value: number) {
    formControl.setValue(formControl.value + value);
  }
}
