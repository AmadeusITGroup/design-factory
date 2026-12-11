import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-button-basic',
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid">
      <div class="demo-row">
        <div id="primary-solid" class="demo-cell">
          <button class="btn btn-primary" type="button">Solid</button>
        </div>
        <div id="primary-outline" class="demo-cell">
          <button class="btn btn-outline-primary" type="button">Outline</button>
        </div>
        <div id="primary-text" class="demo-cell">
          <button class="btn btn-outline-primary df-btn-tertiary" type="button">Text</button>
        </div>
      </div>

      <div class="demo-row">
        <div id="danger-solid" class="demo-cell">
          <button class="btn btn-danger" type="button">Solid</button>
        </div>
        <div id="danger-outline" class="demo-cell">
          <button class="btn btn-outline-danger" type="button">Outline</button>
        </div>
        <div id="danger-text" class="demo-cell">
          <button class="btn btn-outline-danger df-btn-tertiary" type="button">Text</button>
        </div>
      </div>
    </div>
  `
})
export class LegacyButtonBasic {}
