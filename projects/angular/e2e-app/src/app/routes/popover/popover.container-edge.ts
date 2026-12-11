import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';

@Component({
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader],
  styles: `
    :host {
      display: block;
      min-height: 100vh;
      padding-top: 45vh;
    }

    .popover-positioning-container {
      position: relative;
      width: 300px;
      margin-inline: auto;
      display: flex;
      justify-content: flex-end;
    }
  `,
  template: `
    <div class="popover-positioning-container">
      <button dfButton appearance="outline" [dfPopover]="containerPopover">Container edge</button>
      <df-popover #containerPopover placement="top">
        <ng-template>
          <df-popover-header>Relative container edge</df-popover-header>
          <df-popover-body><p>Popover content.</p></df-popover-body>
        </ng-template>
      </df-popover>
    </div>
  `
})
export class PopoverContainerEdge {}
