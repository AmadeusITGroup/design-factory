import { Component } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'app-button-link',
  imports: [DfButton, DfIconButton],
  styleUrls: ['./button.demo.scss'],
  template: `
    <div id="default" class="demo-grid">
      <div id="default-text" class="demo-row">
        <div id="primary-solid" class="demo-cell">
          <a dfButton href="#" variant="primary" appearance="solid">Primary solid</a>
        </div>
        <div id="primary-outline" class="demo-cell">
          <a dfButton href="#" variant="primary" appearance="outline">Primary outline</a>
        </div>
        <div id="primary-text" class="demo-cell">
          <a dfButton href="#" variant="primary" appearance="text">Primary text</a>
        </div>
      </div>

      <div id="default-icon" class="demo-row">
        <div id="icon-primary-solid" class="demo-cell">
          <a
            dfIconButton
            href="#"
            aria-label="Primary solid icon"
            variant="primary"
            appearance="solid"
            class="icon-df-bluetooth"
          ></a>
        </div>
        <div id="icon-primary-outline" class="demo-cell">
          <a
            dfIconButton
            href="#"
            aria-label="Primary outline icon"
            variant="primary"
            appearance="outline"
            class="icon-df-bluetooth"
          ></a>
        </div>
        <div id="icon-primary-text" class="demo-cell">
          <a
            dfIconButton
            href="#"
            aria-label="Primary text icon"
            variant="primary"
            appearance="text"
            class="icon-df-bluetooth"
          ></a>
        </div>
      </div>
    </div>

    <div id="mirror" class="demo-grid demo-grid-alt-body">
      <div id="mirror-text" class="demo-row">
        <div id="mirror-primary-solid" class="demo-cell">
          <a dfButton href="#" variant="primary" appearance="solid" mirror>Primary solid</a>
        </div>
        <div id="mirror-primary-outline" class="demo-cell">
          <a dfButton href="#" variant="primary" appearance="outline" mirror>Primary outline</a>
        </div>
        <div id="mirror-primary-text" class="demo-cell">
          <a dfButton href="#" variant="primary" appearance="text" mirror>Primary text</a>
        </div>
      </div>

      <div id="mirror-icon" class="demo-row">
        <div id="mirror-icon-primary-solid" class="demo-cell">
          <a
            dfIconButton
            href="#"
            aria-label="Mirror primary solid icon"
            variant="primary"
            appearance="solid"
            mirror
            class="icon-df-bluetooth"
          ></a>
        </div>
        <div id="mirror-icon-primary-outline" class="demo-cell">
          <a
            dfIconButton
            href="#"
            aria-label="Mirror primary outline icon"
            variant="primary"
            appearance="outline"
            mirror
            class="icon-df-bluetooth"
          ></a>
        </div>
        <div id="mirror-icon-primary-text" class="demo-cell">
          <a
            dfIconButton
            href="#"
            aria-label="Mirror primary text icon"
            variant="primary"
            appearance="text"
            mirror
            class="icon-df-bluetooth"
          ></a>
        </div>
      </div>
    </div>
  `
})
export class ButtonLink {}
