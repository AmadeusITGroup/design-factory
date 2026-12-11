import { Component, input } from '@angular/core';

@Component({
  selector: 'app-legacy-button-transparent',
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid" [attr.data-surface]="surface()">
      <div class="transparent-surface transparent-surface-subtle">
        <div id="transparent-off" class="demo-row">
          <div class="demo-cell">
            <button class="btn btn-primary" type="button">Solid</button>
          </div>
          <div class="demo-cell">
            <button class="btn btn-outline-primary" type="button">Outline</button>
          </div>
          <div class="demo-cell">
            <button class="btn btn-outline-primary df-btn-tertiary" type="button">Text</button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Solid icon only"
              class="btn btn-primary df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Outline icon only"
              class="btn btn-outline-primary df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Text icon only"
              class="btn btn-outline-primary df-btn-tertiary df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
        </div>

        <div id="transparent-on" class="demo-row">
          <div class="demo-cell">
            <button class="btn btn-primary df-btn-transparent" type="button">Solid</button>
          </div>
          <div class="demo-cell">
            <button class="btn btn-outline-primary df-btn-transparent" type="button">Outline</button>
          </div>
          <div class="demo-cell">
            <button class="btn btn-outline-primary df-btn-tertiary df-btn-transparent" type="button">Text</button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Solid icon only transparent"
              class="btn btn-primary df-btn-transparent df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Outline icon only transparent"
              class="btn btn-outline-primary df-btn-transparent df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Text icon only transparent"
              class="btn btn-outline-primary df-btn-tertiary df-btn-transparent df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
        </div>
      </div>

      <div class="transparent-surface transparent-surface-inverse">
        <div id="mirror-transparent-off" class="demo-row">
          <div class="demo-cell">
            <button class="btn df-btn-primary-mirror" type="button">Solid</button>
          </div>
          <div class="demo-cell">
            <button class="btn df-btn-outline-primary-mirror" type="button">Outline</button>
          </div>
          <div class="demo-cell">
            <button class="btn df-btn-outline-primary-mirror df-btn-tertiary" type="button">Text</button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Mirror solid icon only"
              class="btn df-btn-primary-mirror df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Mirror outline icon only"
              class="btn df-btn-outline-primary-mirror df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Mirror text icon only"
              class="btn df-btn-outline-primary-mirror df-btn-tertiary df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
        </div>

        <div id="mirror-transparent-on" class="demo-row">
          <div class="demo-cell">
            <button class="btn df-btn-primary-mirror df-btn-transparent" type="button">Solid</button>
          </div>
          <div class="demo-cell">
            <button class="btn df-btn-outline-primary-mirror df-btn-transparent" type="button">Outline</button>
          </div>
          <div class="demo-cell">
            <button class="btn df-btn-outline-primary-mirror df-btn-tertiary df-btn-transparent" type="button">
              Text
            </button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Mirror solid icon only transparent"
              class="btn df-btn-primary-mirror df-btn-transparent df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Mirror outline icon only transparent"
              class="btn df-btn-outline-primary-mirror df-btn-transparent df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Mirror text icon only transparent"
              class="btn df-btn-outline-primary-mirror df-btn-tertiary df-btn-transparent df-btn-icononly icon-df-bluetooth"
              type="button"
            ></button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LegacyButtonTransparent {
  readonly surface = input('visual');
}
