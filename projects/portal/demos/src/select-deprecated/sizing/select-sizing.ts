import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';

import {
  DfManageBadgeEventsDirective,
  DfManageNavSelectDirective,
  DfOptionHighlightDirective
} from '@design-factory/design-factory/select';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { Person, SELECT_DATA } from './select-sizing-data';

@Component({
  selector: 'df-demo-select-deprecated-sizing',
  templateUrl: './select-sizing.html',
  imports: [
    DfManageNavSelectDirective,
    DfManageBadgeEventsDirective,
    DfOptionHighlightDirective,
    NgSelectModule,
    FormsModule,
    DfLabel
  ]
})
export class DfdSelectDeprecatedSizing {
  readonly defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true }
  ];

  readonly selectedNumber = signal(this.defaultBindingsList[0]);

  readonly people = signal<Person[]>(SELECT_DATA);
  readonly selectedPersonId2 = signal<string[]>([SELECT_DATA[3].id]);
  readonly selectedPersonId4 = signal<string[]>([SELECT_DATA[3].id]);
  readonly selectedPersonId6 = signal<string[]>([SELECT_DATA[3].id]);
}
