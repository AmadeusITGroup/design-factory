import { Component } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'app-button-icon-only',
  imports: [DfIconButton],
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid">
      <div class="demo-row">
        <div id="primary" class="demo-cell">
          <button
            dfIconButton
            aria-label="Primary"
            variant="primary"
            appearance="solid"
            class="icon-df-bluetooth"
          ></button>
        </div>
        <div id="neutral" class="demo-cell">
          <button
            dfIconButton
            aria-label="Neutral"
            variant="neutral"
            appearance="solid"
            class="icon-df-bluetooth"
          ></button>
        </div>
        <div id="danger" class="demo-cell">
          <button
            dfIconButton
            aria-label="Danger"
            variant="danger"
            appearance="solid"
            class="fa-light fa-trash-alt"
          ></button>
        </div>
      </div>

      <div id="sizes" class="demo-row">
        <div id="size-sm" class="demo-cell">
          <button
            dfIconButton
            aria-label="Small"
            variant="primary"
            appearance="outline"
            size="sm"
            class="icon-df-bluetooth"
          ></button>
        </div>
        <div id="size-md" class="demo-cell">
          <button
            dfIconButton
            aria-label="Default"
            variant="primary"
            appearance="outline"
            size="md"
            class="icon-df-bluetooth"
          ></button>
        </div>
        <div id="size-lg" class="demo-cell">
          <button
            dfIconButton
            aria-label="Large"
            variant="primary"
            appearance="outline"
            size="lg"
            class="icon-df-bluetooth"
          ></button>
        </div>
      </div>
    </div>
  `
})
export class ButtonIconOnly {}
