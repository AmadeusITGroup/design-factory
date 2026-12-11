import { DfPopover, DfPopoverAnchor, DfPopoverBody } from '@design-factory/angular/popover';
import { DfTooltip } from '@design-factory/angular/tooltip';
import { Component, Directive, QueryList, ViewChild, ViewChildren, contentChild, viewChild } from '@angular/core';
// TODO(df-migration popover.legacy-import): Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'app-programmatic-popover',
  imports: [NgbPopoverModule, DfPopover, DfPopoverAnchor, DfPopoverBody],
  template: `
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover1">Programmatic</button>
    <df-popover #popover1>
      <ng-template>
        <df-popover-body>Programmatic content</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.hover-trigger): [human] This hover-triggered popover now opens on click (dfPopover has no hover trigger). Verify and adjust the interaction manually. -->
    <button [dfPopover]="popover2">Hover query guard</button>
    <df-popover #popover2>
      <ng-template>
        <df-popover-body>Hover query guard</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="p" (click)="receive(p)">Receive reference</button>
    <df-popover #p>
      <ng-template>
        <df-popover-body>Template reference argument</df-popover-body>
      </ng-template>
    </df-popover>
  `
})
export class ProgrammaticPopoverComponent {
  context = {};

  @ViewChild(DfPopover) popover!: DfPopover;
  @ViewChild(DfPopover) unsupportedPopover!: DfPopover;
  @ViewChildren(DfPopover) popovers!: QueryList<DfPopover>;
  signalPopover = viewChild<DfPopover>('p');
  requiredSignalPopover = viewChild.required<DfPopover>(DfPopover);
  requiredContentPopover = contentChild.required<DfPopover>(DfPopover);

  open() {
    // TODO(df-migration popover.open-context): DfPopover.open() does not accept a context argument. Migrate this call and its template manually.
    this.popover.open(this.context);
  }

  receive(popover: DfPopover): DfPopover {
    const cast = popover as DfPopover;
    // TODO(df-migration popover.programmatic-api): NgbPopover member 'popoverTitle' has no DfPopover equivalent (DfPopover exposes open(), close(), toggle(), isOpen()). Migrate it manually.
    this.unsupportedPopover.popoverTitle = 'Manual migration';
    return cast;
  }
}

@Directive()
abstract class InheritedPopoverQueryBase {
  @ViewChild(DfPopover) basePopover!: DfPopover;
}

@Component({
  selector: 'app-inherited-popover-query',
  imports: [NgbPopoverModule, DfPopover, DfPopoverAnchor, DfPopoverBody],
  template: `<!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
<!-- TODO(df-migration popover.hover-trigger): [human] This hover-triggered popover now opens on click (dfPopover has no hover trigger). Verify and adjust the interaction manually. -->
    <button [dfPopover]="popover">Inherited query hover</button>
<df-popover #popover>
  <ng-template>
    <df-popover-body>Inherited query hover</df-popover-body>
  </ng-template>
</df-popover>`
})
export class InheritedPopoverQueryComponent extends InheritedPopoverQueryBase {}

@Component({
  selector: 'app-string-query-popover',
  imports: [NgbPopoverModule, DfPopover, DfPopoverAnchor, DfPopoverBody, DfTooltip],
  template: `
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="q">Query target</button>
    <df-popover #q>
      <ng-template>
        <df-popover-body>Query target</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Unrelated hover text">Unrelated hover</button>
  `
})
export class StringQueryPopoverComponent {
  popover = viewChild<DfPopover>('q');
}

@Component({
  selector: 'app-tooltip-with-popover-type',
  imports: [NgbPopoverModule, DfTooltip],
  template: `<!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Only hover tooltip">Only hover tooltip</button>`
})
export class TooltipWithPopoverTypeComponent {
  receive(popover: DfPopover): void {}
}
