import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-buttongroup-orientation',
  templateUrl: './buttongroup-orientation.html',
  imports: [DfButton, DfButtonGroup, DfSeparator]
})
export class DfDemoButtonGroupOrientation {}
