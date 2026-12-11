import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'app-button-with-icon',
  imports: [DfButton, DfIcon],
  styleUrls: ['./button.demo.scss'],
  template: `
    <div class="demo-grid">
      <div class="demo-row">
        <div id="primary" class="demo-cell">
          <button dfButton variant="primary" appearance="solid">
            <df-icon class="icon-df-bluetooth" />
            Primary action
          </button>
        </div>
        <div id="secondary" class="demo-cell">
          <button dfButton variant="primary" appearance="outline">
            <df-icon class="icon-df-bluetooth" />
            Secondary action
          </button>
        </div>
        <div id="tertiary" class="demo-cell">
          <button dfButton variant="primary" appearance="text">
            <df-icon class="icon-df-bluetooth" />
            Tertiary action
          </button>
        </div>
      </div>

      <div id="sizes" class="demo-row">
        <div id="size-sm" class="demo-cell">
          <button dfButton variant="primary" appearance="solid" size="sm">
            <df-icon class="icon-df-bluetooth" />
            Small
          </button>
        </div>
        <div id="size-md" class="demo-cell">
          <button dfButton variant="primary" appearance="solid" size="md">
            <df-icon class="icon-df-bluetooth" />
            Default
          </button>
        </div>
        <div id="size-lg" class="demo-cell">
          <button dfButton variant="primary" appearance="solid" size="lg">
            <df-icon class="icon-df-bluetooth" />
            Large
          </button>
        </div>
      </div>
    </div>
  `
})
export class ButtonWithIcon {}
