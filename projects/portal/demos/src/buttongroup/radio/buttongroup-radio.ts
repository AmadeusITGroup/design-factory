import { Component, signal } from '@angular/core';
import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';

@Component({
  selector: 'df-demo-buttongroup-radio',
  templateUrl: './buttongroup-radio.html',
  imports: [DfRadioButtonGroup, DfRadioButton]
})
export class DfDemoButtonGroupRadio {
  readonly basicSelection = signal('left');
  readonly outlinedSelection = signal('left');
  readonly timeSlot = signal('06:30');
}
