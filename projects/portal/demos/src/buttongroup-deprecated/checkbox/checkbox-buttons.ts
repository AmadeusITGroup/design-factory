import { Component, inject } from '@angular/core';
import { FormControl, NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'df-demo-buttongroup-deprecated-checkbox',
  templateUrl: './checkbox-buttons.html',
  imports: [ReactiveFormsModule, JsonPipe]
})
export class NgbdCheckboxButtons {
  private readonly formBuilder = inject(NonNullableFormBuilder);

  readonly checkboxGroupForm1 = this.formBuilder.group({
    left: true,
    middle: false,
    right: false
  });
  readonly checkboxGroupForm2 = this.formBuilder.group({
    left: true,
    middle: false,
    right: false
  });
  readonly checkboxGroupForm3 = this.formBuilder.group({
    1: true,
    2: false,
    3: new FormControl({ value: false, disabled: true }),
    4: false,
    5: false,
    6: false,
    7: false
  });
  readonly checkboxGroupForm4 = this.formBuilder.group({
    1: true,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false
  });
  readonly checkboxGroupForm5 = this.formBuilder.group({
    1: true,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false
  });
}
