import { Component } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-deprecated-sizing',
  templateUrl: './slider-sizing.html',
  imports: [ReactiveFormsModule, SliderComponent]
})
export class AuSliderDeprecatedSizes {
  largeInputSlider = {
    controlSlider: new FormControl([50]),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)])
  };

  defaultInputSlider = {
    controlSlider: new FormControl([50]),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)])
  };

  smallInputSlider = {
    controlSlider: new FormControl([50]),
    controlInput: new FormControl(50, [Validators.min(0), Validators.max(100)])
  };

  readonly ariaLabelledByLarge = () => `labelLargeSlider`;
  readonly ariaLabelledByDefault = () => `labelDefaultSlider`;
  readonly ariaLabelledBySmall = () => `labelSmallSlider`;

  constructor() {
    this.largeInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.largeInputSlider.controlInput.patchValue(newValue![0], { emitEvent: false }));
    this.largeInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.largeInputSlider.controlInput.valid) {
        this.largeInputSlider.controlSlider.patchValue([newValue], { emitEvent: false });
      }
    });
    this.defaultInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.defaultInputSlider.controlInput.patchValue(newValue![0], { emitEvent: false }));
    this.defaultInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.defaultInputSlider.controlInput.valid) {
        this.defaultInputSlider.controlSlider.patchValue([newValue], { emitEvent: false });
      }
    });
    this.smallInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) => this.smallInputSlider.controlInput.patchValue(newValue![0], { emitEvent: false }));
    this.smallInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue && this.smallInputSlider.controlInput.valid) {
        this.smallInputSlider.controlSlider.patchValue([newValue], { emitEvent: false });
      }
    });
  }
}
