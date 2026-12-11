import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { Person, SELECT_DATA } from './select-readonly-data';

@Component({
  selector: 'df-demo-select-deprecated-readonly',
  templateUrl: './select-readonly.html',
  imports: [NgSelectModule, FormsModule, DfLabel]
})
export class DfdSelectDeprecatedReadonly {
  // Disabled Angular select
  readonly defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true }
  ];

  readonly selectedNumberReadonly = signal(this.defaultBindingsList[0]);

  // Disabled multi-select with badges
  readonly people = signal<Person[]>(SELECT_DATA);
  readonly selectedPeopleReadonly = signal<string[]>([SELECT_DATA[0].id, SELECT_DATA[1].id, SELECT_DATA[2].id]);
}
