import { Component, input } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'app-button-transparent',
  imports: [DfButton, DfIconButton],
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid" [attr.data-surface]="surface()">
      <div class="transparent-surface transparent-surface-subtle">
        <div id="transparent-off" class="demo-row">
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="solid">Solid</button>
          </div>
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="outline">Outline</button>
          </div>
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="text">Text</button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Solid icon only"
              variant="primary"
              appearance="solid"
              class="icon-df-bluetooth"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Outline icon only"
              variant="primary"
              appearance="outline"
              class="icon-df-bluetooth"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Text icon only"
              variant="primary"
              appearance="text"
              class="icon-df-bluetooth"
            ></button>
          </div>
        </div>

        <div id="transparent-on" class="demo-row">
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="solid" transparent>Solid</button>
          </div>
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="outline" transparent>Outline</button>
          </div>
          <div class="demo-cell">
            <button dfButton variant="primary" appearance="text" transparent>Text</button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Solid icon only transparent"
              variant="primary"
              appearance="solid"
              [transparent]="true"
              class="icon-df-bluetooth"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Outline icon only transparent"
              variant="primary"
              appearance="outline"
              [transparent]="true"
              class="icon-df-bluetooth"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Text icon only transparent"
              variant="primary"
              appearance="text"
              [transparent]="true"
              class="icon-df-bluetooth"
            ></button>
          </div>
        </div>
      </div>

      <div class="transparent-surface transparent-surface-inverse">
        <div id="mirror-transparent-off" class="demo-row">
          <div class="demo-cell">
            <button dfButton [mirror]="true" variant="primary" appearance="solid">Solid</button>
          </div>
          <div class="demo-cell">
            <button dfButton [mirror]="true" variant="primary" appearance="outline">Outline</button>
          </div>
          <div class="demo-cell">
            <button dfButton [mirror]="true" variant="primary" appearance="text">Text</button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Mirror solid icon only"
              [mirror]="true"
              variant="primary"
              appearance="solid"
              class="icon-df-bluetooth"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Mirror outline icon only"
              [mirror]="true"
              variant="primary"
              appearance="outline"
              class="icon-df-bluetooth"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Mirror text icon only"
              [mirror]="true"
              variant="primary"
              appearance="text"
              class="icon-df-bluetooth"
            ></button>
          </div>
        </div>

        <div id="mirror-transparent-on" class="demo-row">
          <div class="demo-cell">
            <button dfButton [mirror]="true" variant="primary" appearance="solid" [transparent]="true">Solid</button>
          </div>
          <div class="demo-cell">
            <button dfButton [mirror]="true" variant="primary" appearance="outline" [transparent]="true">
              Outline
            </button>
          </div>
          <div class="demo-cell">
            <button dfButton [mirror]="true" variant="primary" appearance="text" [transparent]="true">Text</button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Mirror solid icon only transparent"
              [mirror]="true"
              variant="primary"
              appearance="solid"
              [transparent]="true"
              class="icon-df-bluetooth"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Mirror outline icon only transparent"
              [mirror]="true"
              variant="primary"
              appearance="outline"
              [transparent]="true"
              class="icon-df-bluetooth"
            ></button>
          </div>
          <div class="demo-cell">
            <button
              dfIconButton
              aria-label="Mirror text icon only transparent"
              [mirror]="true"
              variant="primary"
              appearance="text"
              [transparent]="true"
              class="icon-df-bluetooth"
            ></button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ButtonTransparent {
  readonly surface = input('visual');
}
