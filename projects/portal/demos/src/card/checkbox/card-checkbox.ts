import { Component, signal } from '@angular/core';
import {
  DfCardBody,
  DfCardCaption,
  DfCardCheckbox,
  DfCardCheckboxGroup,
  DfCardHeader,
  DfCardSubtitle
} from '@design-factory/angular/card';
import { DfToggle } from '@design-factory/angular/toggle';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-card-checkbox',
  templateUrl: './card-checkbox.html',
  styles: `
    .card-demo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, min(100%, 22rem));
      justify-content: center;
      gap: var(--df-spacing-6);
    }
  `,
  imports: [
    DfCardBody,
    DfCardCaption,
    DfCardCheckbox,
    DfCardCheckboxGroup,
    DfCardHeader,
    DfCardSubtitle,
    DfToggle,
    DfFormField,
    DfLabel
  ]
})
export class DfDemoCardCheckbox {
  readonly showIndicators = signal(true);
  readonly insurance = signal(true);
  readonly lounge = signal(false);
}
