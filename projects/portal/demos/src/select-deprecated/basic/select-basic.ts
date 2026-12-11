import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'df-demo-select-deprecated-basic',
  templateUrl: './select-basic.html',
  imports: [NgSelectModule, FormsModule, DfLabel]
})
export class DfdSelectDeprecatedBasic {
  readonly defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true }
  ];
  readonly selectedNumber = signal(this.defaultBindingsList[0]);
}
