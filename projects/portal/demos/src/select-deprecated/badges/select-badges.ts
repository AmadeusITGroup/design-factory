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
import { Person, SELECT_DATA } from './select-badges-data';

@Component({
  selector: 'df-demo-select-deprecated-badges',
  templateUrl: './select-badges.html',
  imports: [
    DfManageNavSelectDirective,
    DfManageBadgeEventsDirective,
    DfOptionHighlightDirective,
    NgSelectModule,
    FormsModule,
    DfTooltipTruncateDirective,
    NgbTooltip,
    DfLabel
  ]
})
export class DfdSelectDeprecatedBadges {
  readonly people = signal<Person[]>(SELECT_DATA);
  readonly selectedPersonId = signal<string[]>([SELECT_DATA[3].id]);
}
