import { Component, signal } from '@angular/core';
import {
  DfCardBody,
  DfCardCaption,
  DfCardGroup,
  DfCardHeader,
  DfCardRadio,
  DfCardRadioGroup
} from '@design-factory/angular/card';

@Component({
  selector: 'df-demo-card-group-radio',
  templateUrl: './card-group-radio.html',
  imports: [DfCardBody, DfCardCaption, DfCardGroup, DfCardHeader, DfCardRadio, DfCardRadioGroup]
})
export class DfDemoCardGroupRadio {
  readonly selectedCabin = signal('economy');
}
