import { DfPopover, DfPopoverAnchor, DfPopoverBody } from '@design-factory/angular/popover';
import { Component, input } from '@angular/core';
// TODO(df-migration popover.legacy-import): Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'app-position-target-popover',
  imports: [NgbPopoverModule, DfPopover, DfPopoverAnchor, DfPopoverBody],
  template: `
    <div #field id="field"></div>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover">Local element</button>
    <df-popover #popover [positionTarget]="field">
      <ng-template>
        <df-popover-body>Field</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover1">Component property</button>
    <df-popover #popover1 [positionTarget]="target()">
      <ng-template>
        <df-popover-body>Component</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.position-target): [human] Legacy positionTarget was removed. DfPopover requires an HTMLElement reference and DfTooltip does not support a separate target. -->
    <button [dfPopover]="popover2">Selector</button>
    <df-popover #popover2>
      <ng-template>
        <df-popover-body>Static</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.position-target): [human] Legacy positionTarget was removed. DfPopover requires an HTMLElement reference and DfTooltip does not support a separate target. -->
    <button [dfPopover]="popover3">Bound selector</button>
    <df-popover #popover3>
      <ng-template>
        <df-popover-body>Literal</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.position-target): [human] Legacy positionTarget was removed. DfPopover requires an HTMLElement reference and DfTooltip does not support a separate target. -->
    <button [dfPopover]="popover4">String property</button>
    <df-popover #popover4>
      <ng-template>
        <df-popover-body>Dynamic</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.position-target): [human] Legacy positionTarget was removed. DfPopover requires an HTMLElement reference and DfTooltip does not support a separate target. -->
    <button [dfPopover]="popover5">Mixed property</button>
    <df-popover #popover5>
      <ng-template>
        <df-popover-body>Mixed</df-popover-body>
      </ng-template>
    </df-popover>
  `
})
export class PositionTargetPopoverComponent {
  readonly target = input.required<HTMLElement>();
  selector = '#field';
  mixed: string | HTMLElement = '#field';
}
