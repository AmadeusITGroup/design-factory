import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-button-mirror',
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid bg-alt-body">
      <div id="icon-primary" class="demo-row">
        <div id="icon-primary-solid" class="demo-cell">
          <button
            aria-label="Primary solid icon"
            class="btn df-btn-primary-mirror df-btn-icononly icon-df-bluetooth"
            type="button"
          ></button>
        </div>
        <div id="icon-primary-outline" class="demo-cell">
          <button
            aria-label="Primary outline icon"
            class="btn df-btn-outline-primary-mirror df-btn-icononly icon-df-bluetooth"
            type="button"
          ></button>
        </div>
        <div id="icon-primary-text" class="demo-cell">
          <button
            aria-label="Primary text icon"
            class="btn df-btn-outline-primary-mirror df-btn-icononly df-btn-tertiary icon-df-bluetooth"
            type="button"
          ></button>
        </div>
      </div>

      <div id="icon-neutral" class="demo-row">
        <div id="icon-neutral-solid" class="demo-cell">
          <button
            aria-label="Neutral solid icon"
            class="btn df-btn-neutral-mirror df-btn-icononly icon-df-bluetooth"
            type="button"
          ></button>
        </div>
        <div id="icon-neutral-outline" class="demo-cell">
          <button
            aria-label="Neutral outline icon"
            class="btn df-btn-outline-neutral-mirror df-btn-icononly icon-df-bluetooth"
            type="button"
          ></button>
        </div>
        <div id="icon-neutral-text" class="demo-cell">
          <button
            aria-label="Neutral text icon"
            class="btn df-btn-outline-neutral-mirror df-btn-icononly df-btn-tertiary icon-df-bluetooth"
            type="button"
          ></button>
        </div>
      </div>

      <div id="icon-danger" class="demo-row">
        <div id="icon-danger-solid" class="demo-cell">
          <button
            aria-label="Danger solid icon"
            class="btn df-btn-danger-mirror df-btn-icononly icon-df-bluetooth"
            type="button"
          ></button>
        </div>
        <div id="icon-danger-outline" class="demo-cell">
          <button
            aria-label="Danger outline icon"
            class="btn df-btn-outline-danger-mirror df-btn-icononly icon-df-bluetooth"
            type="button"
          ></button>
        </div>
        <div id="icon-danger-text" class="demo-cell">
          <button
            aria-label="Danger text icon"
            class="btn df-btn-outline-danger-mirror df-btn-icononly df-btn-tertiary icon-df-bluetooth"
            type="button"
          ></button>
        </div>
      </div>

      <div class="demo-row">
        <div id="primary-solid" class="demo-cell">
          <button class="btn df-btn-primary-mirror" type="button">Solid</button>
        </div>
        <div id="primary-outline" class="demo-cell">
          <button class="btn df-btn-outline-primary-mirror" type="button">Outline</button>
        </div>
        <div id="primary-text" class="demo-cell">
          <button class="btn df-btn-outline-primary-mirror df-btn-tertiary" type="button">Text</button>
        </div>
      </div>

      <div class="demo-row">
        <div id="danger-solid" class="demo-cell">
          <button class="btn df-btn-danger-mirror" type="button">Solid</button>
        </div>
        <div id="danger-outline" class="demo-cell">
          <button class="btn df-btn-outline-danger-mirror" type="button">Outline</button>
        </div>
        <div id="danger-text" class="demo-cell">
          <button class="btn df-btn-outline-danger-mirror df-btn-tertiary" type="button">Text</button>
        </div>
      </div>
    </div>
  `
})
export class LegacyButtonMirror {}
