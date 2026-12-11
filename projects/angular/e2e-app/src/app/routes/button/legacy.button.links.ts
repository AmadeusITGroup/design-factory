import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-button-link',
  styleUrls: ['./button.demo.scss'],
  template: `
    <div id="default" class="demo-grid">
      <div id="default-text" class="demo-row">
        <div id="primary-solid" class="demo-cell">
          <a href="#" class="btn btn-primary">Primary solid</a>
        </div>
        <div id="primary-outline" class="demo-cell">
          <a href="#" class="btn btn-outline-primary">Primary outline</a>
        </div>
        <div id="primary-text" class="demo-cell">
          <a href="#" class="btn btn-outline-primary df-btn-tertiary">Primary text</a>
        </div>
      </div>

      <div id="default-icon" class="demo-row">
        <div id="icon-primary-solid" class="demo-cell">
          <a href="#" aria-label="Primary solid icon" class="btn btn-primary df-btn-icononly icon-df-bluetooth"></a>
        </div>
        <div id="icon-primary-outline" class="demo-cell">
          <a
            href="#"
            aria-label="Primary outline icon"
            class="btn btn-outline-primary df-btn-icononly icon-df-bluetooth"
          ></a>
        </div>
        <div id="icon-primary-text" class="demo-cell">
          <a
            href="#"
            aria-label="Primary text icon"
            class="btn btn-outline-primary df-btn-icononly df-btn-tertiary icon-df-bluetooth"
          ></a>
        </div>
      </div>
    </div>

    <div id="mirror" class="demo-grid demo-grid-alt-body">
      <div id="mirror-text" class="demo-row">
        <div id="mirror-primary-solid" class="demo-cell">
          <a href="#" class="btn df-btn-primary-mirror">Primary solid</a>
        </div>
        <div id="mirror-primary-outline" class="demo-cell">
          <a href="#" class="btn df-btn-outline-primary-mirror">Primary outline</a>
        </div>
        <div id="mirror-primary-text" class="demo-cell">
          <a href="#" class="btn df-btn-outline-primary-mirror df-btn-tertiary">Primary text</a>
        </div>
      </div>

      <div id="mirror-icon" class="demo-row">
        <div id="mirror-icon-primary-solid" class="demo-cell">
          <a
            href="#"
            aria-label="Mirror primary solid icon"
            class="btn df-btn-primary-mirror df-btn-icononly icon-df-bluetooth"
          ></a>
        </div>
        <div id="mirror-icon-primary-outline" class="demo-cell">
          <a
            href="#"
            aria-label="Mirror primary outline icon"
            class="btn df-btn-outline-primary-mirror df-btn-icononly icon-df-bluetooth"
          ></a>
        </div>
        <div id="mirror-icon-primary-text" class="demo-cell">
          <a
            href="#"
            aria-label="Mirror primary text icon"
            class="btn df-btn-outline-primary-mirror df-btn-icononly df-btn-tertiary icon-df-bluetooth"
          ></a>
        </div>
      </div>
    </div>
  `
})
export class LegacyButtonLink {}
