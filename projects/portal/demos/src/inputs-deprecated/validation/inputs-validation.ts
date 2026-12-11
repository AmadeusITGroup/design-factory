import { Component } from '@angular/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'df-demo-inputs-deprecated-validation',
  templateUrl: './inputs-validation.html',
  imports: [NgSelectModule, FormsModule]
})
export class NgbdInputsValidation {
  selectedNumber1 = null;
  selectedNumber2 = null;

  defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true },
    { value: 5, label: '6' },
    { value: 5, label: '7' },
    { value: 5, label: '8' },
    { value: 5, label: '9' },
    { value: 5, label: '10' },
    { value: 5, label: '11' },
    { value: 5, label: '12' },
    { value: 5, label: '13' },
    { value: 5, label: '14' },
    { value: 5, label: '15' }
  ];
}
