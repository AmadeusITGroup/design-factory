import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-button-disabled',
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid">
      <div id="shared-disabled">
        <div class="demo-row">
          <div id="before" class="demo-cell">
            <button class="btn btn-outline-primary" type="button">Before</button>
          </div>
        </div>

        <div id="text-disabled" class="demo-row">
          <div class="demo-cell">
            <button type="button" class="btn btn-primary" disabled>Solid</button>
          </div>
          <div class="demo-cell">
            <button type="button" class="btn btn-outline-primary" disabled>Outline</button>
          </div>
          <div class="demo-cell">
            <button type="button" class="btn btn-outline-primary df-btn-tertiary" disabled>Text</button>
          </div>
        </div>

        <div id="with-icon-disabled" class="demo-row">
          <div class="demo-cell">
            <button type="button" class="btn btn-primary" disabled>
              <span aria-hidden="true" class="icon-df-bluetooth"></span>
              Solid
            </button>
          </div>
          <div class="demo-cell">
            <button type="button" class="btn btn-outline-primary" disabled>
              <span aria-hidden="true" class="icon-df-bluetooth"></span>
              Outline
            </button>
          </div>
          <div class="demo-cell">
            <button type="button" class="btn btn-outline-primary df-btn-tertiary" disabled>
              <span aria-hidden="true" class="icon-df-bluetooth"></span>
              Text
            </button>
          </div>
        </div>

        <div id="icon-only-disabled" class="demo-row">
          <div class="demo-cell">
            <button
              aria-label="Disabled"
              class="btn btn-primary df-btn-icononly icon-df-bluetooth"
              disabled
              type="button"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Disabled outline"
              class="btn btn-outline-primary df-btn-icononly icon-df-bluetooth"
              disabled
              type="button"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Disabled link"
              class="btn btn-outline-primary df-btn-icononly df-btn-tertiary icon-df-bluetooth"
              disabled
              type="button"
            ></button>
          </div>
        </div>

        <div id="transparent-disabled" class="demo-row">
          <div class="demo-cell">
            <button class="btn btn-primary df-btn-transparent" disabled type="button">Solid</button>
          </div>
          <div class="demo-cell">
            <button class="btn btn-outline-primary df-btn-transparent" disabled type="button">Outline</button>
          </div>
          <div class="demo-cell">
            <button class="btn btn-outline-primary df-btn-tertiary df-btn-transparent" disabled type="button">
              Text
            </button>
          </div>
          <div class="demo-cell">
            <button
              aria-label="Disabled transparent icon"
              class="btn btn-outline-primary df-btn-transparent df-btn-icononly icon-df-bluetooth"
              disabled
              type="button"
            ></button>
          </div>
        </div>
      </div>

      <div id="links-disabled" class="demo-row">
        <div class="demo-cell">
          <a class="btn btn-primary disabled" aria-disabled="true" tabindex="-1">Solid</a>
        </div>
        <div class="demo-cell">
          <a class="btn btn-outline-primary disabled" aria-disabled="true" tabindex="-1">Outline</a>
        </div>
        <div class="demo-cell">
          <a class="btn btn-outline-primary df-btn-tertiary disabled" aria-disabled="true" tabindex="-1">Text</a>
        </div>
      </div>

      <div id="mirror-disabled" class="demo-row demo-grid-alt-body">
        <div class="demo-cell">
          <button class="btn df-btn-primary-mirror" disabled type="button">Solid</button>
        </div>
        <div class="demo-cell">
          <button class="btn df-btn-outline-primary-mirror" disabled type="button">Outline</button>
        </div>
        <div class="demo-cell">
          <button
            aria-label="Disabled mirror icon"
            class="btn df-btn-outline-primary-mirror df-btn-icononly icon-df-bluetooth"
            disabled
            type="button"
          ></button>
        </div>
        <div class="demo-cell">
          <a class="btn df-btn-outline-primary-mirror disabled" aria-disabled="true" tabindex="-1">Outline link</a>
        </div>
      </div>

      <div id="mirror-transparent-disabled" class="demo-row demo-grid-alt-body">
        <div class="demo-cell">
          <button class="btn df-btn-primary-mirror df-btn-transparent" disabled type="button">Solid</button>
        </div>
        <div class="demo-cell">
          <button class="btn df-btn-outline-primary-mirror df-btn-transparent" disabled type="button">Outline</button>
        </div>
        <div class="demo-cell">
          <button class="btn df-btn-outline-primary-mirror df-btn-tertiary df-btn-transparent" disabled type="button">
            Text
          </button>
        </div>
        <div class="demo-cell">
          <button
            aria-label="Disabled mirror transparent icon"
            class="btn df-btn-outline-primary-mirror df-btn-transparent df-btn-icononly icon-df-bluetooth"
            disabled
            type="button"
          ></button>
        </div>
      </div>

      <div class="demo-row">
        <div id="after" class="demo-cell">
          <button class="btn btn-outline-primary" type="button">After</button>
        </div>
      </div>
    </div>
  `
})
export class LegacyButtonDisabled {}
