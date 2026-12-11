import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';

@Component({
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader],
  styles: `
    .popover-demo {
      display: flex;
      min-width: 750px;
      min-height: 400px;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: var(--df-spacing-3);
      padding: var(--df-spacing-7);
    }
  `,
  template: `
    <div class="popover-demo">
      <button dfButton appearance="outline" [dfPopover]="topPopover">Top</button>
      <df-popover #topPopover placement="top">
        <ng-template>
          <df-popover-header>Popover top</df-popover-header>
          <df-popover-body>
            <p>Popover content with several words.</p>
            <p>Additional content.</p>
          </df-popover-body>
        </ng-template>
      </df-popover>
      <button dfButton appearance="outline" [dfPopover]="bottomPopover">Bottom</button>
      <df-popover #bottomPopover placement="bottom">
        <ng-template>
          <df-popover-header>Popover bottom</df-popover-header>
          <df-popover-body>
            <p>Popover content with several words.</p>
            <p>Additional content.</p>
          </df-popover-body>
        </ng-template>
      </df-popover>
      <button dfButton appearance="outline" [dfPopover]="leftPopover">Left</button>
      <df-popover #leftPopover placement="left">
        <ng-template>
          <df-popover-header>Popover left</df-popover-header>
          <df-popover-body>
            <p>Popover content with several words.</p>
            <p>Additional content.</p>
          </df-popover-body>
        </ng-template>
      </df-popover>
      <button dfButton appearance="outline" [dfPopover]="rightPopover">Right</button>
      <df-popover #rightPopover placement="right">
        <ng-template>
          <df-popover-header>Popover right</df-popover-header>
          <df-popover-body>
            <p>Popover content with several words.</p>
            <p>Additional content.</p>
          </df-popover-body>
        </ng-template>
      </df-popover>
      <button dfButton appearance="outline" [dfPopover]="smallPopover">Small</button>
      <df-popover #smallPopover size="sm">
        <ng-template>
          <df-popover-header>Popover small</df-popover-header>
          <df-popover-body>
            <p>Popover content with several words.</p>
            <p>Additional content.</p>
          </df-popover-body>
        </ng-template>
      </df-popover>
      <button dfButton appearance="outline" [dfPopover]="largePopover">Large</button>
      <df-popover #largePopover size="lg">
        <ng-template>
          <df-popover-header>Popover large</df-popover-header>
          <df-popover-body>
            <p>Popover content with several words.</p>
            <p>Additional content.</p>
          </df-popover-body>
        </ng-template>
      </df-popover>
    </div>
  `
})
export class PopoverBasic {}
