import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-button-with-icon',
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid">
      <div class="demo-row">
        <div id="primary" class="demo-cell">
          <button class="btn btn-primary" type="button">
            <span aria-hidden="true" class="icon-df-bluetooth"></span>
            Primary action
          </button>
        </div>
        <div id="secondary" class="demo-cell">
          <button class="btn btn-outline-primary" type="button">
            <span aria-hidden="true" class="icon-df-bluetooth"></span>
            Secondary action
          </button>
        </div>
        <div id="tertiary" class="demo-cell">
          <button class="btn btn-outline-primary df-btn-tertiary" type="button">
            <span aria-hidden="true" class="icon-df-bluetooth"></span>
            Tertiary action
          </button>
        </div>
      </div>

      <div id="sizes" class="demo-row">
        <div id="size-sm" class="demo-cell">
          <button class="btn btn-primary btn-sm" type="button">
            <span aria-hidden="true" class="icon-df-bluetooth"></span>
            Small
          </button>
        </div>
        <div id="size-md" class="demo-cell">
          <button class="btn btn-primary" type="button">
            <span aria-hidden="true" class="icon-df-bluetooth"></span>
            Default
          </button>
        </div>
        <div id="size-lg" class="demo-cell">
          <button class="btn btn-primary btn-lg" type="button">
            <span aria-hidden="true" class="icon-df-bluetooth"></span>
            Large
          </button>
        </div>
      </div>
    </div>
  `
})
export class LegacyButtonWithIcon {}
