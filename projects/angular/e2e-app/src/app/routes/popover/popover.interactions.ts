import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';

@Component({
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader],
  styles: `
    .popover-demo {
      display: flex;
      min-height: 250px;
      min-width: 750px;
      align-items: center;
      justify-content: center;
      gap: var(--df-spacing-3);
    }
  `,
  template: `
    <div class="popover-demo">
      <button dfButton appearance="outline">Before</button>
      <button dfButton appearance="outline" [dfPopover]="popover">Open popover</button>
      <df-popover #popover>
        <ng-template>
          <df-popover-header>Popover title</df-popover-header>
          <df-popover-body>Popover content</df-popover-body>
        </ng-template>
      </df-popover>
      <button dfButton appearance="outline">After</button>
    </div>
  `
})
export class PopoverInteractions {}
