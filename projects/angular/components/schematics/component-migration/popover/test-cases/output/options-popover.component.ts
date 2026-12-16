import { DfPopover, DfPopoverAnchor, DfPopoverBody } from '@design-factory/angular/popover';
import { DfTooltip } from '@design-factory/angular/tooltip';
import { Component } from '@angular/core';
// TODO(df-migration popover.legacy-import): Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'app-options-popover',
  imports: [NgbPopoverModule, DfPopover, DfPopoverAnchor, DfPopoverBody, DfTooltip],
  template: `
    <input #target>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover1">Body container</button>
    <df-popover #popover1 container="body">
      <ng-template>
        <df-popover-body>Body container</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.container): Only container="body" is supported; the other legacy container value was removed. -->
    <button [dfPopover]="popover2">Other container</button>
    <df-popover #popover2>
      <ng-template>
        <df-popover-body>Unsupported container</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover3">Outside</button>
    <df-popover #popover3>
      <ng-template>
        <df-popover-body>Outside close</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover4">Bound outside</button>
    <df-popover #popover4>
      <ng-template>
        <df-popover-body>Bound outside close</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover5">True</button>
    <df-popover #popover5>
      <ng-template>
        <df-popover-body>True close</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.auto-close): [human] Legacy autoClose behavior was removed. Verify inside-click behavior manually. -->
    <button [dfPopover]="popover6">False</button>
    <df-popover #popover6>
      <ng-template>
        <df-popover-body>False close</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.auto-close): [human] Legacy autoClose behavior was removed. Verify inside-click behavior manually. -->
    <button [dfPopover]="popover7">Bound false</button>
    <df-popover #popover7>
      <ng-template>
        <df-popover-body>Bound false close</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.auto-close): [human] Legacy autoClose behavior was removed. Verify inside-click behavior manually. -->
    <button [dfPopover]="popover8">Inside</button>
    <df-popover #popover8>
      <ng-template>
        <df-popover-body>Inside close</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.open-close-delay): [human] openDelay / closeDelay are not supported by DfPopover or DfTooltip and were removed. -->
    <button [dfPopover]="popover9">Delays</button>
    <df-popover #popover9>
      <ng-template>
        <df-popover-body>Delayed</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.positioning): Legacy popperOptions was removed. Review custom positioning. -->
    <button [dfPopover]="popover10">
      Custom positioning
    </button>
    <df-popover #popover10 [positionTarget]="target">
      <ng-template>
        <df-popover-body>Positioning</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.context): Popover context cannot be supplied at open time. Review the generated template outlet context. -->
    <button [dfPopover]="popover11">Context</button>
    <df-popover #popover11>
      <ng-template>
        <df-popover-body>Context</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.dynamic-placement): Dynamic placement was migrated. Verify that it returns a supported placement. -->
    <button [dfPopover]="popover12">Dynamic placement</button>
    <df-popover #popover12 [placement]="placement">
      <ng-template>
        <df-popover-body>Dynamic placement</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover13">Literal placement array</button>
    <df-popover #popover13 placement="bottom top auto">
      <ng-template>
        <df-popover-body>Literal placement array</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.dynamic-triggers): Dynamic triggers were removed. Verify the replacement interaction. -->
    <button [dfPopover]="popover14">Dynamic triggers</button>
    <df-popover #popover14>
      <ng-template>
        <df-popover-body>Dynamic triggers</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated to a tooltip automatically. Verify behavior and visual appearance. It now also opens on keyboard focus and long press. -->
    <button dfTooltip="Bound hover trigger">Bound hover trigger</button>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.custom-trigger): [human] This popover used custom triggers and now opens on click (dfPopover only supports click). Verify and adjust the interaction manually. -->
    <button [dfPopover]="popover15">Click and blur</button>
    <df-popover #popover15>
      <ng-template>
        <df-popover-body>Click and blur</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.custom-trigger): [human] This popover used custom triggers and now opens on click (dfPopover only supports click). Verify and adjust the interaction manually. -->
    <button [dfPopover]="popover16">Focus trigger</button>
    <df-popover #popover16>
      <ng-template>
        <df-popover-body>Focus trigger</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.custom-trigger): [human] This popover used custom triggers and now opens on click (dfPopover only supports click). Verify and adjust the interaction manually. -->
    <button [dfPopover]="popover17">Mixed hover click trigger</button>
    <df-popover #popover17>
      <ng-template>
        <df-popover-body>Mixed hover click trigger</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.custom-trigger): [human] This popover used custom triggers and now opens on click (dfPopover only supports click). Verify and adjust the interaction manually. -->
    <button [dfPopover]="popover18">Hover click trigger</button>
    <df-popover #popover18>
      <ng-template>
        <df-popover-body>Hover click trigger</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover19" [dfPopoverDisabled]="true">Manual</button>
    <df-popover #popover19>
      <ng-template>
        <df-popover-body>Manual</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="manualOpen">Manual open click</button>
    <df-popover #manualOpen>
      <ng-template>
        <df-popover-body>Manual open click</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="manualToggle">Manual toggle click</button>
    <df-popover #manualToggle>
      <ng-template>
        <df-popover-body>Manual toggle click</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.open-context): DfPopover.open() does not accept a context argument. Migrate this call and its template manually. -->
    <button
      [dfPopover]="manualContext"
      [dfPopoverDisabled]="true"
      (click)="manualContext.open(context)"
    >Manual open context</button>
    <df-popover #manualContext>
      <ng-template>
        <df-popover-body>Manual open context</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.open-context): DfPopover.open() does not accept a context argument. Migrate this call and its template manually. -->
    <a (click)="manualContext.open(context)">Open with context elsewhere</a>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button
      [dfPopover]="manualExtra"
      [dfPopoverDisabled]="true"
      (click)="manualExtra.open()"
      (focus)="onFocus()"
    >Manual extra handler</button>
    <df-popover #manualExtra>
      <ng-template>
        <df-popover-body>Manual extra handler</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover20" [dfPopoverDisabled]="true">Disabled manual</button>
    <df-popover #popover20>
      <ng-template>
        <df-popover-body>Disabled manual</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover21">Bare disable</button>
    <df-popover #popover21>
      <ng-template>
        <df-popover-body>Bare disable</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover22" [dfPopoverDisabled]="true">Text disable</button>
    <df-popover #popover22>
      <ng-template>
        <df-popover-body>Text disable</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover23" [dfPopoverDisabled]="true">Text false disable</button>
    <df-popover #popover23>
      <ng-template>
        <df-popover-body>Text false disable</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover24">Bound false disable</button>
    <df-popover #popover24>
      <ng-template>
        <df-popover-body>Bound false disable</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover25" [dfPopoverDisabled]="true">Bound true disable</button>
    <df-popover #popover25>
      <ng-template>
        <df-popover-body>Bound true disable</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="p" (click)="p.open()">Open</button>
    <df-popover #p>
      <ng-template>
        <df-popover-body>Reference API</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="q" (click)="q.close()">Close</button>
    <df-popover #q>
      <ng-template>
        <df-popover-body>Reference API</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="r" (click)="r.toggle()">Toggle</button>
    <df-popover #r>
      <ng-template>
        <df-popover-body>Reference API</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="s" (click)="s.isOpen()">Is open</button>
    <df-popover #s>
      <ng-template>
        <df-popover-body>Reference API</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover26">Events</button>
    <df-popover #popover26 (shown)="onShown()" (hidden)="onHidden()">
      <ng-template>
        <df-popover-body>Events</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.custom-class): [human] Unsupported popoverClass values were removed. Review the removed classes listed here. Removed: design-factory-v2, design-factory, extra. -->
    <button [dfPopover]="popover27">
      Custom classes
    </button>
    <df-popover #popover27 size="sm">
      <ng-template>
        <df-popover-body>Custom classes</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.custom-class): [human] Unsupported popoverClass values were removed. Review the removed classes listed here. Removed: [dynamic]. -->
    <button [dfPopover]="popover28">Bound class</button>
    <df-popover #popover28>
      <ng-template>
        <df-popover-body>Bound class</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.custom-class): [human] Unsupported popoverClass values were removed. Review the removed classes listed here. Removed: design-factory-v2, translate-y-wide. -->
    <button [dfPopover]="popover29">
      Bound size and classes
    </button>
    <df-popover #popover29 size="sm">
      <ng-template>
        <df-popover-body>Bound size and classes</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover30" [dfPopoverDisabled]="!(count)">Click numeric content</button>
    <df-popover #popover30>
      <ng-template>
        <df-popover-body>{{ count }}</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover31">Legacy placement names</button>
    <df-popover #popover31 placement="start top-end">
      <ng-template>
        <df-popover-body>Legacy placement names</df-popover-body>
      </ng-template>
    </df-popover>
  `
})
export class OptionsPopoverComponent {
  count: number = 3;
  positionOptions = {};
  context = {};
  placement = 'top';
  triggers = 'click';
  disabled = false;
  dynamicClass = 'popover-lg';

  onShown() {}
  onHidden() {}
  onFocus() {}
}
