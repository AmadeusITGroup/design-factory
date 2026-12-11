import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-button-sizes',
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid">
      <div id="sizes" class="demo-row">
        <div id="size-sm" class="demo-cell">
          <button class="btn btn-primary btn-sm" type="button">Small</button>
        </div>
        <div id="size-md" class="demo-cell">
          <button class="btn btn-primary" type="button">Default</button>
        </div>
        <div id="size-lg" class="demo-cell">
          <button class="btn btn-primary btn-lg" type="button">Large</button>
        </div>
      </div>
    </div>
  `
})
export class LegacyButtonSizes {}
