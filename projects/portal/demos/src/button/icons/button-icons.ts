import { Component } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-demo-button-icons',
  templateUrl: './button-icons.html',
  imports: [DfButton, DfIcon, DfIconButton]
})
export class DfDemoButtonIcons {}
