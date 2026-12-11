import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';

@Component({
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader],
  styles: `
    :host {
      display: block;
      min-height: 100vh;
    }

    .popover-positioning-trigger {
      position: fixed;
    }

    .popover-positioning-top,
    .popover-positioning-bottom {
      left: 50%;
      transform: translateX(-50%);
    }

    .popover-positioning-top {
      top: 8px;
    }

    .popover-positioning-auto-corner {
      top: 8px;
      left: 8px;
    }

    .popover-positioning-bottom {
      bottom: 8px;
    }

    .popover-positioning-left,
    .popover-positioning-right {
      top: 50%;
      transform: translateY(-50%);
    }

    .popover-positioning-left {
      left: 8px;
    }

    .popover-positioning-right {
      right: 8px;
    }
  `,
  template: `
    <button
      dfButton
      appearance="outline"
      class="popover-positioning-trigger popover-positioning-top"
      [dfPopover]="topPopover"
    >
      Top edge
    </button>
    <df-popover #topPopover placement="top bottom">
      <ng-template>
        <df-popover-header>Top edge</df-popover-header>
        <df-popover-body><p>Popover content.</p></df-popover-body>
      </ng-template>
    </df-popover>
    <button
      dfButton
      appearance="outline"
      class="popover-positioning-trigger popover-positioning-bottom"
      [dfPopover]="bottomPopover"
    >
      Bottom edge
    </button>
    <df-popover #bottomPopover placement="bottom top">
      <ng-template>
        <df-popover-header>Bottom edge</df-popover-header>
        <df-popover-body><p>Popover content.</p></df-popover-body>
      </ng-template>
    </df-popover>
    <button
      dfButton
      appearance="outline"
      class="popover-positioning-trigger popover-positioning-left"
      [dfPopover]="leftPopover"
    >
      Left edge
    </button>
    <df-popover #leftPopover placement="left right">
      <ng-template>
        <df-popover-header>Left edge</df-popover-header>
        <df-popover-body><p>Popover content.</p></df-popover-body>
      </ng-template>
    </df-popover>
    <button
      dfButton
      appearance="outline"
      class="popover-positioning-trigger popover-positioning-right"
      [dfPopover]="rightPopover"
    >
      Right edge
    </button>
    <df-popover #rightPopover placement="right left">
      <ng-template>
        <df-popover-header>Right edge</df-popover-header>
        <df-popover-body><p>Popover content.</p></df-popover-body>
      </ng-template>
    </df-popover>
    <button
      dfButton
      appearance="outline"
      class="popover-positioning-trigger popover-positioning-auto-corner"
      [dfPopover]="autoCornerPopover"
    >
      Auto corner
    </button>
    <df-popover #autoCornerPopover>
      <ng-template>
        <df-popover-header>Auto corner</df-popover-header>
        <df-popover-body><p>Popover content.</p></df-popover-body>
      </ng-template>
    </df-popover>
  `
})
export class PopoverPositioning {}
