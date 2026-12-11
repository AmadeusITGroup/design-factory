import { Component } from '@angular/core';
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'app-options-popover',
  imports: [NgbPopoverModule],
  template: `
    <button ngbPopover="Body container" container="body">Body container</button>
    <button ngbPopover="Unsupported container" container="inline">Other container</button>
    <button ngbPopover="Outside close" autoClose="outside">Outside</button>
    <button ngbPopover="Bound outside close" [autoClose]="'outside'">Bound outside</button>
    <button ngbPopover="True close" autoClose="true">True</button>
    <button ngbPopover="False close" autoClose="false">False</button>
    <button ngbPopover="Bound false close" [autoClose]="false">Bound false</button>
    <button ngbPopover="Inside close" autoClose="inside">Inside</button>
    <button ngbPopover="Delayed" openDelay="100" closeDelay="200">Delays</button>
    <button ngbPopover="Positioning" [popperOptions]="positionOptions" [positionTarget]="target">
      Custom positioning
    </button>
    <button ngbPopover="Context" [popoverContext]="context">Context</button>
    <button ngbPopover="Dynamic placement" [placement]="placement">Dynamic placement</button>
    <button ngbPopover="Literal placement array" [placement]="['bottom', 'top', 'auto']">Literal placement array</button>
    <button ngbPopover="Dynamic triggers" [triggers]="triggers">Dynamic triggers</button>
    <button ngbPopover="Bound hover trigger" [triggers]="'mouseenter:mouseleave'">Bound hover trigger</button>
    <button ngbPopover="Click and blur" triggers="click:blur focus:blur">Click and blur</button>
    <button ngbPopover="Focus trigger" triggers="focus">Focus trigger</button>
    <button ngbPopover="Mixed hover click trigger" triggers="mouseenter:click">Mixed hover click trigger</button>
    <button ngbPopover="Hover click trigger" triggers="hover click">Hover click trigger</button>
    <button ngbPopover="Manual" triggers="manual">Manual</button>
    <button ngbPopover="Manual open click" triggers="manual" #manualOpen="ngbPopover"
      (click)="manualOpen.open()">Manual open click</button>
    <button ngbPopover="Manual toggle click" triggers="manual" #manualToggle="ngbPopover"
      (click)="manualToggle.toggle()">Manual toggle click</button>
    <button ngbPopover="Manual open context" triggers="manual" #manualContext="ngbPopover"
      (click)="manualContext.open(context)">Manual open context</button>
    <a (click)="manualContext.open(context)">Open with context elsewhere</a>
    <button ngbPopover="Manual extra handler" triggers="manual" #manualExtra="ngbPopover"
      (click)="manualExtra.open()" (focus)="onFocus()">Manual extra handler</button>
    <button ngbPopover="Disabled manual" triggers="manual" [disablePopover]="disabled">Disabled manual</button>
    <button ngbPopover="Bare disable" disablePopover>Bare disable</button>
    <button ngbPopover="Text disable" disablePopover="true">Text disable</button>
    <button ngbPopover="Text false disable" disablePopover="false">Text false disable</button>
    <button ngbPopover="Bound false disable" [disablePopover]="false">Bound false disable</button>
    <button ngbPopover="Bound true disable" [disablePopover]="true">Bound true disable</button>
    <button ngbPopover="Reference API" #p="ngbPopover" (click)="p.open()">Open</button>
    <button ngbPopover="Reference API" #q="ngbPopover" (click)="q.close()">Close</button>
    <button ngbPopover="Reference API" #r="ngbPopover" (click)="r.toggle()">Toggle</button>
    <button ngbPopover="Reference API" #s="ngbPopover" (click)="s.isOpen()">Is open</button>
    <button ngbPopover="Events" (shown)="onShown()" (hidden)="onHidden()">Events</button>
    <button ngbPopover="Custom classes" popoverClass="popover-sm design-factory-v2 design-factory extra">
      Custom classes
    </button>
    <button ngbPopover="Bound class" [popoverClass]="dynamicClass">Bound class</button>
    <button ngbPopover="Bound size and classes" [popoverClass]="'design-factory-v2 popover-sm translate-y-wide'">
      Bound size and classes
    </button>
    <button [ngbPopover]="count">Click numeric content</button>
    <button ngbPopover="Legacy placement names" placement="left top-right">Legacy placement names</button>
  `
})
export class OptionsPopoverComponent {
  count: number = 3;
  positionOptions = {};
  target = document.body;
  context = {};
  placement = 'top';
  triggers = 'click';
  disabled = false;
  dynamicClass = 'popover-lg';

  onShown() {}
  onHidden() {}
  onFocus() {}
}
