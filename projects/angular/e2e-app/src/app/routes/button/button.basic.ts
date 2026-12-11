import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'app-button-basic',
  imports: [DfButton],
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid">
      <div class="demo-row">
        <div id="primary-solid" class="demo-cell">
          <button dfButton variant="primary" appearance="solid">Solid</button>
        </div>
        <div id="primary-outline" class="demo-cell">
          <button dfButton variant="primary" appearance="outline">Outline</button>
        </div>
        <div id="primary-text" class="demo-cell">
          <button dfButton variant="primary" appearance="text">Text</button>
        </div>
      </div>

      <div class="demo-row">
        <div id="danger-solid" class="demo-cell">
          <button dfButton variant="danger" appearance="solid">Solid</button>
        </div>
        <div id="danger-outline" class="demo-cell">
          <button dfButton variant="danger" appearance="outline">Outline</button>
        </div>
        <div id="danger-text" class="demo-cell">
          <button dfButton variant="danger" appearance="text">Text</button>
        </div>
      </div>
    </div>
  `
})
export class ButtonBasic {}
