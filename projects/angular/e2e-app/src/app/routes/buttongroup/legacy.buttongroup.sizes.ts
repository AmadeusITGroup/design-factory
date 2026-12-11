import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-buttongroup-sizes',
  styleUrls: ['./buttongroup.demo.scss'],
  template: `
    <div class="demo-grid">
      <div id="sizes" class="demo-row">
        <div class="demo-cell">
          <div class="btn-group btn-group-sm" role="group" aria-label="Small example">
            <button type="button" class="btn btn-outline-primary">Left</button>
            <button type="button" class="btn btn-outline-primary">Middle</button>
            <button type="button" class="btn btn-outline-primary">Right</button>
          </div>
          <div class="btn-group-vertical btn-group-sm" role="group" aria-label="Small vertical example">
            <button type="button" class="btn btn-outline-primary">Top</button>
            <button type="button" class="btn btn-outline-primary">Middle</button>
            <button type="button" class="btn btn-outline-primary">Bottom</button>
          </div>
        </div>

        <div class="demo-cell">
          <div class="btn-group" role="group" aria-label="Default example">
            <button type="button" class="btn btn-outline-primary">Left</button>
            <button type="button" class="btn btn-outline-primary">Middle</button>
            <button type="button" class="btn btn-outline-primary">Right</button>
          </div>
          <div class="btn-group-vertical" role="group" aria-label="Default vertical example">
            <button type="button" class="btn btn-outline-primary">Top</button>
            <button type="button" class="btn btn-outline-primary">Middle</button>
            <button type="button" class="btn btn-outline-primary">Bottom</button>
          </div>
        </div>

        <div class="demo-cell">
          <div class="btn-group btn-group-lg" role="group" aria-label="Large example">
            <button type="button" class="btn btn-outline-primary">Left</button>
            <button type="button" class="btn btn-outline-primary">Middle</button>
            <button type="button" class="btn btn-outline-primary">Right</button>
          </div>
          <div class="btn-group-vertical btn-group-lg" role="group" aria-label="Large vertical example">
            <button type="button" class="btn btn-outline-primary">Top</button>
            <button type="button" class="btn btn-outline-primary">Middle</button>
            <button type="button" class="btn btn-outline-primary">Bottom</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LegacyButtonGroupSizes {}
