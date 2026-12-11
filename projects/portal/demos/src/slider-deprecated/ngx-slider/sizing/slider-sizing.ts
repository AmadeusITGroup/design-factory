import { Component } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { DfSliderModule } from '@design-factory/design-factory/slider';
import { debounceTime } from 'rxjs/operators';

@Component({
  selector: 'df-demo-old-slider-sizing',
  templateUrl: './slider-sizing.html',
  imports: [DfSliderModule, ReactiveFormsModule]
})
export class NgbdSliderSizes {
  largeInputSlider = {
    controlSlider: new FormControl(50),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)]),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      hidePointerLabels: true,
      ariaLabelledBy: 'labelLargeSlider',
      ariaLabel: undefined, // needs to be set to `undefined` for arialLabeledBy to work
      animate: false
    }
  };

  defaultInputSlider = {
    controlSlider: new FormControl(50),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)]),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      hidePointerLabels: true,
      ariaLabelledBy: 'labelDefaultSlider',
      ariaLabel: undefined, // needs to be set to `undefined` for arialLabeledBy to work
      animate: false
    }
  };

  smallInputSlider = {
    controlSlider: new FormControl(50),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)]),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      hidePointerLabels: true,
      ariaLabelledBy: 'labelSmallSlider',
      ariaLabel: undefined, // needs to be set to `undefined` for arialLabeledBy to work
      animate: false
    }
  };

  constructor() {
    this.largeInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.largeInputSlider.controlInput.patchValue(newValue, { emitEvent: false }));
    this.largeInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.largeInputSlider.controlInput.valid) {
        this.largeInputSlider.controlSlider.patchValue(newValue, { emitEvent: false });
      }
    });
    this.defaultInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.defaultInputSlider.controlInput.patchValue(newValue, { emitEvent: false }));
    this.defaultInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.defaultInputSlider.controlInput.valid) {
        this.defaultInputSlider.controlSlider.patchValue(newValue, { emitEvent: false });
      }
    });
    this.smallInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.smallInputSlider.controlInput.patchValue(newValue, { emitEvent: false }));
    this.smallInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.smallInputSlider.controlInput.valid) {
        this.smallInputSlider.controlSlider.patchValue(newValue, { emitEvent: false });
      }
    });
  }
}
