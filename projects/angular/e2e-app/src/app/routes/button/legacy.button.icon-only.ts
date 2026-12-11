import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-button-icon-only',
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid">
      <div class="demo-row">
        <div id="primary" class="demo-cell">
          <button aria-label="Primary" class="btn btn-primary df-btn-icononly icon-df-bluetooth" type="button"></button>
        </div>
        <div id="neutral" class="demo-cell">
          <button aria-label="Neutral" class="btn btn-neutral df-btn-icononly icon-df-bluetooth" type="button"></button>
        </div>
        <div id="danger" class="demo-cell">
          <button
            aria-label="Danger"
            class="btn btn-danger df-btn-icononly fa-light fa-trash-alt"
            type="button"
          ></button>
        </div>
      </div>

      <div id="sizes" class="demo-row">
        <div id="size-sm" class="demo-cell">
          <button
            aria-label="Small"
            class="btn btn-outline-primary df-btn-icononly btn-sm icon-df-bluetooth"
            type="button"
          ></button>
        </div>
        <div id="size-md" class="demo-cell">
          <button
            aria-label="Default"
            class="btn btn-outline-primary df-btn-icononly icon-df-bluetooth"
            type="button"
          ></button>
        </div>
        <div id="size-lg" class="demo-cell">
          <button
            aria-label="Large"
            class="btn btn-outline-primary df-btn-icononly btn-lg icon-df-bluetooth"
            type="button"
          ></button>
        </div>
      </div>
    </div>
  `
})
export class LegacyButtonIconOnly {}
