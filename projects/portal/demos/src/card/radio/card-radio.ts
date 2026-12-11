import { Component, signal } from '@angular/core';
import {
  DfCardBody,
  DfCardCaption,
  DfCardHeader,
  DfCardRadio,
  DfCardRadioGroup,
  DfCardSubtitle
} from '@design-factory/angular/card';
import { DfToggle } from '@design-factory/angular/toggle';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-card-radio',
  templateUrl: './card-radio.html',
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
    DfCardHeader,
    DfCardRadio,
    DfCardRadioGroup,
    DfCardSubtitle,
    DfToggle,
    DfFormField,
    DfLabel
  ]
})
export class DfDemoCardRadio {
  readonly showIndicators = signal(true);
  readonly selectedCabin = signal('economy');
}
