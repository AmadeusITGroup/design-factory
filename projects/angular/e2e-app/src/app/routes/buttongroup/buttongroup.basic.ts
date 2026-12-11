import { Component, input } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { type DisabledMode, isButtonDisabled } from './disabled-mode';

@Component({
  selector: 'app-buttongroup-basic',
  imports: [DfButton, DfButtonGroup],
  styleUrls: ['./buttongroup.demo.scss'],
  template: `
    <div class="demo-grid" [class.mirror]="mirror()">
      <div class="demo-row">
        <div id="horizontal" class="demo-cell">
          <df-button-group appearance="outline" aria-label="Basic example" [mirror]="mirror()">
            <button dfButton appearance="solid" [disabled]="isDisabled(0)">Main Action</button>
            <button dfButton [disabled]="isDisabled(1)">Left</button>
            <button dfButton [disabled]="isDisabled(2)">Middle</button>
            <button dfButton [disabled]="isDisabled(3)">Right</button>
          </df-button-group>
        </div>
      </div>

      <div class="demo-row">
        <div id="vertical" class="demo-cell">
          <df-button-group
            orientation="vertical"
            appearance="outline"
            aria-label="Basic vertical example"
            [mirror]="mirror()"
          >
            <button dfButton appearance="solid" [disabled]="isDisabled(0)">Main Action</button>
            <button dfButton [disabled]="isDisabled(1)">Top</button>
            <button dfButton [disabled]="isDisabled(2)">Middle</button>
            <button dfButton [disabled]="isDisabled(3)">Bottom</button>
          </df-button-group>
        </div>
      </div>
    </div>
  `
})
export class ButtonGroupBasic {
  /** Bound from the `disabled` query parameter via `withComponentInputBinding()`. */
  readonly disabled = input<DisabledMode>('none');
  /** Bound from the `mirror` query parameter via `withComponentInputBinding()`. */
  readonly mirror = input(false, { transform: (value: string): boolean => value === 'true' });

  protected isDisabled(index: number): boolean {
    return isButtonDisabled(this.disabled(), index);
  }
}
