import { Component, Directive, QueryList, ViewChild, ViewChildren, contentChild, viewChild } from '@angular/core';
import { NgbPopover, NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'app-programmatic-popover',
  imports: [NgbPopoverModule],
  template: `
    <button ngbPopover="Programmatic content">Programmatic</button>
    <button ngbPopover="Hover query guard" triggers="mouseenter:mouseleave">Hover query guard</button>
    <button ngbPopover="Template reference argument" #p="ngbPopover" (click)="receive(p)">Receive reference</button>
  `
})
export class ProgrammaticPopoverComponent {
  context = {};

  @ViewChild(NgbPopover) popover!: NgbPopover;
  @ViewChild(NgbPopover) unsupportedPopover!: NgbPopover;
  @ViewChildren(NgbPopover) popovers!: QueryList<NgbPopover>;
  signalPopover = viewChild<NgbPopover>('p');
  requiredSignalPopover = viewChild.required<NgbPopover>(NgbPopover);
  requiredContentPopover = contentChild.required<NgbPopover>(NgbPopover);

  open() {
    this.popover.open(this.context);
  }

  receive(popover: NgbPopover): NgbPopover {
    const cast = popover as NgbPopover;
    this.unsupportedPopover.popoverTitle = 'Manual migration';
    return cast;
  }
}

@Directive()
abstract class InheritedPopoverQueryBase {
  @ViewChild(NgbPopover) basePopover!: NgbPopover;
}

@Component({
  selector: 'app-inherited-popover-query',
  imports: [NgbPopoverModule],
  template: `<button ngbPopover="Inherited query hover" triggers="hover">Inherited query hover</button>`
})
export class InheritedPopoverQueryComponent extends InheritedPopoverQueryBase {}

@Component({
  selector: 'app-string-query-popover',
  imports: [NgbPopoverModule],
  template: `
    <button ngbPopover="Query target" #q="ngbPopover">Query target</button>
    <button ngbPopover="Unrelated hover text" triggers="hover">Unrelated hover</button>
  `
})
export class StringQueryPopoverComponent {
  popover = viewChild<NgbPopover>('q');
}

@Component({
  selector: 'app-tooltip-with-popover-type',
  imports: [NgbPopoverModule],
  template: `<button ngbPopover="Only hover tooltip" triggers="hover">Only hover tooltip</button>`
})
export class TooltipWithPopoverTypeComponent {
  receive(popover: NgbPopover): void {}
}
