import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'app-button-sizes',
  imports: [DfButton],
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid">
      <div id="sizes" class="demo-row">
        <div id="size-sm" class="demo-cell">
          <button dfButton variant="primary" appearance="solid" size="sm">Small</button>
        </div>
        <div id="size-md" class="demo-cell">
          <button dfButton variant="primary" appearance="solid" size="md">Default</button>
        </div>
        <div id="size-lg" class="demo-cell">
          <button dfButton variant="primary" appearance="solid" size="lg">Large</button>
        </div>
      </div>
    </div>
  `
})
export class ButtonSizes {}
