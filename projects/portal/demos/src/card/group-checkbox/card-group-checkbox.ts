import { Component, signal } from '@angular/core';
import {
  DfCardBody,
  DfCardCaption,
  DfCardCheckbox,
  DfCardCheckboxGroup,
  DfCardGroup,
  DfCardHeader
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-group-checkbox',
  templateUrl: './card-group-checkbox.html',
  imports: [DfCardBody, DfCardCaption, DfCardCheckbox, DfCardCheckboxGroup, DfCardGroup, DfCardHeader]
})
export class DfDemoCardGroupCheckbox {
  readonly insurance = signal(true);
  readonly lounge = signal(false);
  readonly transfer = signal(false);
}
