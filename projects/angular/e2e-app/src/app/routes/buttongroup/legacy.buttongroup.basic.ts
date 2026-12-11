import { Component, input } from '@angular/core';
import { type DisabledMode, isButtonDisabled } from './disabled-mode';

@Component({
  selector: 'app-legacy-buttongroup-basic',
  styleUrls: ['./buttongroup.demo.scss'],
  template: `
    <div class="demo-grid">
      <div class="demo-row">
        <div id="horizontal" class="demo-cell">
          <div class="btn-group" role="group" aria-label="Basic example">
            <button type="button" class="btn btn-primary" [class.disabled]="isDisabled(0)" [disabled]="isDisabled(0)">
              Main Action
            </button>
            <button
              type="button"
              class="btn btn-outline-primary"
              [class.disabled]="isDisabled(1)"
              [disabled]="isDisabled(1)"
            >
              Left
            </button>
            <button
              type="button"
              class="btn btn-outline-primary"
              [class.disabled]="isDisabled(2)"
              [disabled]="isDisabled(2)"
            >
              Middle
            </button>
            <button
              type="button"
              class="btn btn-outline-primary"
              [class.disabled]="isDisabled(3)"
              [disabled]="isDisabled(3)"
            >
              Right
            </button>
          </div>
        </div>
      </div>

      <div class="demo-row">
        <div id="vertical" class="demo-cell">
          <div class="btn-group-vertical" role="group" aria-label="Basic vertical example">
            <button type="button" class="btn btn-primary" [class.disabled]="isDisabled(0)" [disabled]="isDisabled(0)">
              Main Action
            </button>
            <button
              type="button"
              class="btn btn-outline-primary"
              [class.disabled]="isDisabled(1)"
              [disabled]="isDisabled(1)"
            >
              Top
            </button>
            <button
              type="button"
              class="btn btn-outline-primary"
              [class.disabled]="isDisabled(2)"
              [disabled]="isDisabled(2)"
            >
              Middle
            </button>
            <button
              type="button"
              class="btn btn-outline-primary"
              [class.disabled]="isDisabled(3)"
              [disabled]="isDisabled(3)"
            >
              Bottom
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LegacyButtonGroupBasic {
  /** Bound from the `disabled` query parameter via `withComponentInputBinding()`. */
  readonly disabled = input<DisabledMode>('none');

  protected isDisabled(index: number): boolean {
    return isButtonDisabled(this.disabled(), index);
  }
}
