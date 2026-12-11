import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'df-demo-buttongroup-deprecated-radio',
  templateUrl: './radio-buttons.html',
  imports: [ReactiveFormsModule]
})
export class NgbdsRadioButton {
  private readonly formBuilder = inject(NonNullableFormBuilder);

  readonly radioButtonsGroup1 = this.formBuilder.group({
    radioButtons1: 'left'
  });
  readonly radioButtonsGroup2 = this.formBuilder.group({
    radioButtons2: 'left'
  });
  readonly radioButtonsGroup3 = this.formBuilder.group({
    radioButtons3: 1
  });
  readonly radioButtonsGroup4 = this.formBuilder.group({
    radioButtons4: 1
  });
  readonly radioButtonsGroup5 = this.formBuilder.group({
    radioButtons5: 1
  });
}
