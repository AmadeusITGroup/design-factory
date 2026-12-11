import { DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import {
  DfManageBadgeEventsDirective,
  DfManageNavSelectDirective,
  DfOptionHighlightDirective
} from '@design-factory/design-factory/select';
import { DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { FormsModule } from '@angular/forms';
import { Person, SELECT_DATA } from './select-validation-data';

@Component({
  selector: 'df-demo-select-deprecated-validation',
  templateUrl: './select-validation.html',
  imports: [
    DfManageNavSelectDirective,
    DfManageBadgeEventsDirective,
    DfOptionHighlightDirective,
    NgSelectModule,
    FormsModule,
    NgbTooltip,
    DfTooltipTruncateDirective,
    DfLabel
  ]
})
export class DfdSelectDeprecatedValidation {
  // Angular select
  readonly defaultBindingsList = [
    { value: 1, label: '1' },
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5', disabled: true }
  ];
  readonly selectedNumber = signal(this.defaultBindingsList[0]);

  // Multiple select with badges
  readonly people = signal<Person[]>(SELECT_DATA);
  readonly selectedPeople1 = signal<string[]>([SELECT_DATA[0].id, SELECT_DATA[1].id]);
  readonly selectedPeople2 = signal<string[]>([SELECT_DATA[0].id, SELECT_DATA[1].id]);
  readonly selectedPeople3 = signal<string[]>([SELECT_DATA[0].id, SELECT_DATA[1].id]);
}
