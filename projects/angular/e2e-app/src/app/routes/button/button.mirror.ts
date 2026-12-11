import { Component } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'app-button-mirror',
  imports: [DfButton, DfIconButton],
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid demo-grid-alt-body">
      <div id="icon-primary" class="demo-row">
        <div id="icon-primary-solid" class="demo-cell">
          <button
            dfIconButton
            aria-label="Primary solid icon"
            [mirror]="true"
            variant="primary"
            appearance="solid"
            class="icon-df-bluetooth"
          ></button>
        </div>
        <div id="icon-primary-outline" class="demo-cell">
          <button
            dfIconButton
            aria-label="Primary outline icon"
            [mirror]="true"
            variant="primary"
            appearance="outline"
            class="icon-df-bluetooth"
          ></button>
        </div>
        <div id="icon-primary-text" class="demo-cell">
          <button
            dfIconButton
            aria-label="Primary text icon"
            [mirror]="true"
            variant="primary"
            appearance="text"
            class="icon-df-bluetooth"
          ></button>
        </div>
      </div>

      <div id="icon-neutral" class="demo-row">
        <div id="icon-neutral-solid" class="demo-cell">
          <button
            dfIconButton
            aria-label="Neutral solid icon"
            [mirror]="true"
            variant="neutral"
            appearance="solid"
            class="icon-df-bluetooth"
          ></button>
        </div>
        <div id="icon-neutral-outline" class="demo-cell">
          <button
            dfIconButton
            aria-label="Neutral outline icon"
            [mirror]="true"
            variant="neutral"
            appearance="outline"
            class="icon-df-bluetooth"
          ></button>
        </div>
        <div id="icon-neutral-text" class="demo-cell">
          <button
            dfIconButton
            aria-label="Neutral text icon"
            [mirror]="true"
            variant="neutral"
            appearance="text"
            class="icon-df-bluetooth"
          ></button>
        </div>
      </div>

      <div id="icon-danger" class="demo-row">
        <div id="icon-danger-solid" class="demo-cell">
          <button
            dfIconButton
            aria-label="Danger solid icon"
            [mirror]="true"
            variant="danger"
            appearance="solid"
            class="icon-df-bluetooth"
          ></button>
        </div>
        <div id="icon-danger-outline" class="demo-cell">
          <button
            dfIconButton
            aria-label="Danger outline icon"
            [mirror]="true"
            variant="danger"
            appearance="outline"
            class="icon-df-bluetooth"
          ></button>
        </div>
        <div id="icon-danger-text" class="demo-cell">
          <button
            dfIconButton
            aria-label="Danger text icon"
            [mirror]="true"
            variant="danger"
            appearance="text"
            class="icon-df-bluetooth"
          ></button>
        </div>
      </div>

      <div class="demo-row">
        <div id="primary-solid" class="demo-cell">
          <button dfButton [mirror]="true" variant="primary" appearance="solid">Solid</button>
        </div>
        <div id="primary-outline" class="demo-cell">
          <button dfButton [mirror]="true" variant="primary" appearance="outline">Outline</button>
        </div>
        <div id="primary-text" class="demo-cell">
          <button dfButton [mirror]="true" variant="primary" appearance="text">Text</button>
        </div>
      </div>

      <div class="demo-row">
        <div id="danger-solid" class="demo-cell">
          <button dfButton [mirror]="true" variant="danger" appearance="solid">Solid</button>
        </div>
        <div id="danger-outline" class="demo-cell">
          <button dfButton [mirror]="true" variant="danger" appearance="outline">Outline</button>
        </div>
        <div id="danger-text" class="demo-cell">
          <button dfButton [mirror]="true" variant="danger" appearance="text">Text</button>
        </div>
      </div>
    </div>
  `
})
export class ButtonMirror {}
