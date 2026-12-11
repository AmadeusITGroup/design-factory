import { Component, input } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { type DisabledMode, isButtonDisabled } from './disabled-mode';

@Component({
  selector: 'app-buttongroup-links',
  imports: [DfButton, DfButtonGroup],
  styleUrls: ['./buttongroup.demo.scss'],
  template: `
    <div class="demo-grid" [class.mirror]="mirror()">
      <div class="demo-row">
        <div id="horizontal" class="demo-cell">
          <df-button-group appearance="outline" aria-label="Basic links example" [mirror]="mirror()">
            <a dfButton href="/buttongroup/links" appearance="solid" [disabled]="isDisabled(0)">Main Action</a>
            <a dfButton href="/buttongroup/links" [disabled]="isDisabled(1)">Left</a>
            <a dfButton href="/buttongroup/links" [disabled]="isDisabled(2)">Middle</a>
            <a dfButton href="/buttongroup/links" [disabled]="isDisabled(3)">Right</a>
          </df-button-group>
        </div>
      </div>

      <div class="demo-row">
        <div id="vertical" class="demo-cell">
          <df-button-group
            orientation="vertical"
            appearance="outline"
            aria-label="Basic vertical links example"
            [mirror]="mirror()"
          >
            <a dfButton href="/buttongroup/links" appearance="solid" [disabled]="isDisabled(0)">Main Action</a>
            <a dfButton href="/buttongroup/links" [disabled]="isDisabled(1)">Top</a>
            <a dfButton href="/buttongroup/links" [disabled]="isDisabled(2)">Middle</a>
            <a dfButton href="/buttongroup/links" [disabled]="isDisabled(3)">Bottom</a>
          </df-button-group>
        </div>
      </div>
    </div>
  `
})
export class ButtonGroupLinks {
  /** Bound from the `disabled` query parameter via `withComponentInputBinding()`. */
  readonly disabled = input<DisabledMode>('none');
  /** Bound from the `mirror` query parameter via `withComponentInputBinding()`. */
  readonly mirror = input(false, { transform: (value: string): boolean => value === 'true' });

  protected isDisabled(index: number): boolean {
    return isButtonDisabled(this.disabled(), index);
  }
}
