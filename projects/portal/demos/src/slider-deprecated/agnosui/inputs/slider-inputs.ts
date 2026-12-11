import { Component, inject } from '@angular/core';
import { Validators, ValidatorFn, AbstractControl, NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

enum RangeType {
  MIN,
  MAX
}

@Component({
  selector: 'df-demo-slider-deprecated-inputs',
  templateUrl: './slider-inputs.html',
  imports: [ReactiveFormsModule, SliderComponent]
})
export class AuSliderDeprecatedInputs {
  private readonly fb = inject(NonNullableFormBuilder);

  doubleControlInputMin = this.fb.control(20, [Validators.min(0), this.rangeValidator(RangeType.MIN).bind(this)]);
  doubleControlInputMax = this.fb.control(80, [Validators.max(100), this.rangeValidator(RangeType.MAX).bind(this)]);

  simpleHorizontalInputSlider = {
    controlSlider: this.fb.control([50]),
    controlInput: this.fb.control([50], [Validators.min(0), Validators.max(100)])
  };

  doubleHorizontalInputSlider = {
    sliderForm: this.fb.group({
      sliderControl: this.fb.control([20, 80]),
      controlInputMin: this.doubleControlInputMin,
      controlInputMax: this.doubleControlInputMax
    })
  };

  readonly ariaLabelledBy = () => `labelHorizontalInputSimpleSliderAUI`;
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return `Label minimum value`;
    } else {
      return `Label maximum value`;
    }
  };

  constructor() {
    this.simpleHorizontalInputSlider.controlSlider.valueChanges
      .pipe(debounceTime(200))
      .subscribe((newValue) =>
        this.simpleHorizontalInputSlider.controlInput.patchValue(newValue, { emitEvent: false })
      );
    this.simpleHorizontalInputSlider.controlInput.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue !== undefined && this.simpleHorizontalInputSlider.controlInput.valid) {
        this.simpleHorizontalInputSlider.controlSlider.patchValue(newValue, { emitEvent: false });
      }
    });

    const sliderControl = this.doubleHorizontalInputSlider.sliderForm.get('sliderControl')!;
    sliderControl.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      this.doubleControlInputMin.patchValue(Math.min(...newValue), { emitEvent: false });
      this.doubleControlInputMax.patchValue(Math.max(...newValue), { emitEvent: false });
    });
    this.doubleControlInputMin.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue !== undefined && this.doubleControlInputMin.valid) {
        sliderControl.patchValue([newValue, sliderControl.value[1]], { emitEvent: false });
      }
    });
    this.doubleControlInputMax.valueChanges.pipe(debounceTime(200)).subscribe((newValue) => {
      if (newValue !== undefined && this.doubleControlInputMax.valid) {
        sliderControl.patchValue([sliderControl.value[0], newValue], { emitEvent: false });
      }
    });
  }

  private rangeValidator(rangeType: RangeType): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      let test: boolean;
      if (rangeType === RangeType.MAX) {
        test = this.doubleControlInputMin ? control.value >= this.doubleControlInputMin.value : false;
      } else {
        test = this.doubleControlInputMax ? control.value <= this.doubleControlInputMax.value : false;
      }
      return test ? null : { range: { value: control.value } };
    };
  }
}
