import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfButtonGroup } from '@design-factory/angular/buttongroup';

@Component({
  selector: 'app-buttongroup-sizes',
  imports: [DfButton, DfButtonGroup],
  styleUrls: ['./buttongroup.demo.scss'],
  template: `
    <div class="demo-grid">
      <div id="sizes" class="demo-row">
        <div class="demo-cell">
          <df-button-group size="sm" appearance="outline" aria-label="Small example">
            <button dfButton>Left</button>
            <button dfButton>Middle</button>
            <button dfButton>Right</button>
          </df-button-group>
          <df-button-group size="sm" orientation="vertical" appearance="outline" aria-label="Small vertical example">
            <button dfButton>Top</button>
            <button dfButton>Middle</button>
            <button dfButton>Bottom</button>
          </df-button-group>
        </div>

        <div class="demo-cell">
          <df-button-group appearance="outline" aria-label="Default example">
            <button dfButton>Left</button>
            <button dfButton>Middle</button>
            <button dfButton>Right</button>
          </df-button-group>
          <df-button-group orientation="vertical" appearance="outline" aria-label="Default vertical example">
            <button dfButton>Top</button>
            <button dfButton>Middle</button>
            <button dfButton>Bottom</button>
          </df-button-group>
        </div>

        <div class="demo-cell">
          <df-button-group size="lg" appearance="outline" aria-label="Large example">
            <button dfButton>Left</button>
            <button dfButton>Middle</button>
            <button dfButton>Right</button>
          </df-button-group>
          <df-button-group size="lg" orientation="vertical" appearance="outline" aria-label="Large vertical example">
            <button dfButton>Top</button>
            <button dfButton>Middle</button>
            <button dfButton>Bottom</button>
          </df-button-group>
        </div>
      </div>
    </div>
  `
})
export class ButtonGroupSizes {}
