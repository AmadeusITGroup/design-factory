import { Component } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'app-button-icon-api',
  imports: [DfIconButton],
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid">
      <div class="demo-row">
        <div class="demo-cell">
          <button dfIconButton aria-label="Host class icon" class="icon-df-bluetooth"></button>
        </div>
        <div class="demo-cell">
          <button dfIconButton aria-label="DF icon class" class="icon-df-bluetooth"></button>
        </div>
      </div>
    </div>
  `
})
export class ButtonIconApi {}
