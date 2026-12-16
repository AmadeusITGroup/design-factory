import { Component, TemplateRef } from '@angular/core';
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

class UndecidedPopoverBase {
  inheritedContent!: string | TemplateRef<unknown>;
}

@Component({
  selector: 'app-undecided-popover',
  imports: [NgbPopoverModule],
  template: `
    <ng-template #templateContent><strong>Template branch</strong></ng-template>
    <button [ngbPopover]="mixedContent" triggers="hover focus" [openDelay]="0" closeDelay="150">Hover string or template</button>
    <button [ngbPopover]="mixedContent" triggers="hover" container="body">Hover undecided with container</button>
    <button [ngbPopover]="mixedContent" triggers="hover" [disablePopover]="disabled">Disabled hover string or template</button>
    <button [ngbPopover]="mixedContent">Click string or template</button>
    <button [ngbPopover]="anyContent">Any content</button>
    <button [ngbPopover]="anyContent" triggers="hover">Any hover content</button>
    <button [ngbPopover]="unknownContent">Unknown content</button>
    <button [ngbPopover]="unknownContent" triggers="hover">Unknown hover content</button>
    @for (item of mixedItems; track $index) {
      <button [ngbPopover]="item">Loop item</button>
    }
    @let contentAlias = mixedContent;
    <button [ngbPopover]="contentAlias">Resolved local alias</button>
    <button [ngbPopover]="inheritedContent">Inherited member</button>
    <button [ngbPopover]="mixedContent" [popoverTitle]="mixedTitle">Undecided title</button>
    <button [ngbPopover]="maybeText">Nullable content only</button>
    <button [ngbPopover]="maybeText" [popoverTitle]="knownTitle">Nullable content with known title</button>
    <button [ngbPopover]="emptyContent" [popoverTitle]="emptyTitle" [disablePopover]="disabled">
      Both sides can be empty
    </button>
    <button ngbPopover="Content" [popoverTitle]="unknownTitle">Unknown nullable title</button>
  `
})
export class UndecidedPopoverComponent extends UndecidedPopoverBase {
  mixedContent!: string | TemplateRef<unknown> | undefined;
  mixedTitle!: string | TemplateRef<unknown> | undefined;
  maybeText?: string;
  knownTitle = 'Known title';
  emptyContent?: string;
  emptyTitle?: string;
  disabled = false;
  anyContent: any;
  unknownContent!: unknown;
  unknownTitle!: unknown;
  mixedItems: Array<string | TemplateRef<unknown>> = [];
}
