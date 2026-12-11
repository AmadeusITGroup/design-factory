import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfButtonGroup } from '@design-factory/angular/buttongroup';

@Component({
  selector: 'df-demo-buttongroup-disabled',
  templateUrl: './buttongroup-disabled.html',
  imports: [DfButton, DfButtonGroup]
})
export class DfDemoButtonGroupDisabled {}
