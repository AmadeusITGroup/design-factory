import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfButton } from '@design-factory/angular/button';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-button-disabled',
  templateUrl: './button-disabled.html',
  imports: [DfButton, DfToggle, RouterLink]
})
export class DfDemoButtonDisabled {
  readonly disabled = signal(true);
}
