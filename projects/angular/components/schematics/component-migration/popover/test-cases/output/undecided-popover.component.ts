import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';
import { DfTooltip } from '@design-factory/angular/tooltip';
import { NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef } from '@angular/core';
// TODO(df-migration popover.legacy-import): Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

class UndecidedPopoverBase {
  inheritedContent!: string | TemplateRef<unknown>;
}

@Component({
  selector: 'app-undecided-popover',
  imports: [NgbPopoverModule, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader, DfTooltip, NgTemplateOutlet],
  template: `
    <ng-template #templateContent><strong>Template branch</strong></ng-template>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.hover-trigger): [human] This hover-triggered popover now opens on click (dfPopover has no hover trigger). Verify and adjust the interaction manually. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the dfTooltip or dfPopover branch that matches its real type. -->
    @let popoverContent = mixedContent;
    <button
      [dfPopover]="popover"
      [dfPopoverDisabled]="!popoverContent || typeof popoverContent !== 'object'"
      [dfTooltip]="typeof popoverContent === 'object' ? null : popoverContent"
      [dfTooltipOpenDelay]="0"
      dfTooltipCloseDelay="150"
    >Hover string or template</button>
    <df-popover #popover>
      <ng-template>
        <df-popover-body>
          <ng-container [ngTemplateOutlet]="typeof popoverContent === 'object' ? popoverContent : null" />
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.hover-trigger): [human] This hover-triggered popover now opens on click (dfPopover has no hover trigger). Verify and adjust the interaction manually. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the dfTooltip or dfPopover branch that matches its real type. -->
    @let popoverContent1 = mixedContent;
    <button
      [dfPopover]="popover1"
      [dfPopoverDisabled]="!popoverContent1 || typeof popoverContent1 !== 'object'"
      [dfTooltip]="typeof popoverContent1 === 'object' ? null : popoverContent1"
    >Hover undecided with container</button>
    <df-popover #popover1 container="body">
      <ng-template>
        <df-popover-body>
          <ng-container [ngTemplateOutlet]="typeof popoverContent1 === 'object' ? popoverContent1 : null" />
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.hover-trigger): [human] This hover-triggered popover now opens on click (dfPopover has no hover trigger). Verify and adjust the interaction manually. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the dfTooltip or dfPopover branch that matches its real type. -->
    @let popoverContent2 = mixedContent;
    <button
      [dfPopover]="popover2"
      [dfPopoverDisabled]="disabled || (!popoverContent2 || typeof popoverContent2 !== 'object')"
      [dfTooltip]="typeof popoverContent2 === 'object' ? null : popoverContent2"
      [dfTooltipDisabled]="disabled"
    >Disabled hover string or template</button>
    <df-popover #popover2>
      <ng-template>
        <df-popover-body>
          <ng-container [ngTemplateOutlet]="typeof popoverContent2 === 'object' ? popoverContent2 : null" />
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
    @let popoverContent3 = mixedContent;
    <button [dfPopover]="popover3" [dfPopoverDisabled]="!(popoverContent3)">Click string or template</button>
    <df-popover #popover3>
      <ng-template>
        <df-popover-body>
          @if (typeof popoverContent3 === 'object') {
            <ng-container [ngTemplateOutlet]="popoverContent3" />
          } @else {
            {{ popoverContent3 }}
          }
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
    @let popoverContent4 = anyContent;
    <button [dfPopover]="popover4" [dfPopoverDisabled]="!(popoverContent4)">Any content</button>
    <df-popover #popover4>
      <ng-template>
        <df-popover-body>
          @if (typeof popoverContent4 === 'object') {
            <ng-container [ngTemplateOutlet]="popoverContent4" />
          } @else {
            {{ popoverContent4 }}
          }
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.hover-trigger): [human] This hover-triggered popover now opens on click (dfPopover has no hover trigger). Verify and adjust the interaction manually. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the dfTooltip or dfPopover branch that matches its real type. -->
    @let popoverContent5 = anyContent;
    <button
      [dfPopover]="popover5"
      [dfPopoverDisabled]="!popoverContent5 || typeof popoverContent5 !== 'object'"
      [dfTooltip]="typeof popoverContent5 === 'object' ? null : popoverContent5"
    >Any hover content</button>
    <df-popover #popover5>
      <ng-template>
        <df-popover-body>
          <ng-container [ngTemplateOutlet]="typeof popoverContent5 === 'object' ? popoverContent5 : null" />
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
    @let popoverContent6 = unknownContent;
    <button [dfPopover]="popover6" [dfPopoverDisabled]="!(popoverContent6)">Unknown content</button>
    <df-popover #popover6>
      <ng-template>
        <df-popover-body>
          @if (typeof popoverContent6 === 'object') {
            <ng-container [ngTemplateOutlet]="$any(popoverContent6)" />
          } @else {
            {{ popoverContent6 }}
          }
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.hover-trigger): [human] This hover-triggered popover now opens on click (dfPopover has no hover trigger). Verify and adjust the interaction manually. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the dfTooltip or dfPopover branch that matches its real type. -->
    @let popoverContent7 = unknownContent;
    <button
      [dfPopover]="popover7"
      [dfPopoverDisabled]="!popoverContent7 || typeof popoverContent7 !== 'object'"
      [dfTooltip]="typeof popoverContent7 === 'object' ? null : $any(popoverContent7)"
    >Unknown hover content</button>
    <df-popover #popover7>
      <ng-template>
        <df-popover-body>
          <ng-container [ngTemplateOutlet]="typeof popoverContent7 === 'object' ? $any(popoverContent7) : null" />
        </df-popover-body>
      </ng-template>
    </df-popover>
    @for (item of mixedItems; track $index) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
      @let popoverContent8 = item;
      <button [dfPopover]="popover8" [dfPopoverDisabled]="!(popoverContent8)">Loop item</button>
      <df-popover #popover8>
        <ng-template>
          <df-popover-body>
            @if (typeof popoverContent8 === 'object') {
              <ng-container [ngTemplateOutlet]="popoverContent8" />
            } @else {
              {{ popoverContent8 }}
            }
          </df-popover-body>
        </ng-template>
      </df-popover>
    }
    @let contentAlias = mixedContent;
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
    @let popoverContent9 = contentAlias;
    <button [dfPopover]="popover9" [dfPopoverDisabled]="!(popoverContent9)">Resolved local alias</button>
    <df-popover #popover9>
      <ng-template>
        <df-popover-body>
          @if (typeof popoverContent9 === 'object') {
            <ng-container [ngTemplateOutlet]="popoverContent9" />
          } @else {
            {{ popoverContent9 }}
          }
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
    @let popoverContent10 = inheritedContent;
    <button [dfPopover]="popover10" [dfPopoverDisabled]="!(popoverContent10)">Inherited member</button>
    <df-popover #popover10>
      <ng-template>
        <df-popover-body>
          @if (typeof popoverContent10 === 'object') {
            <ng-container [ngTemplateOutlet]="popoverContent10" />
          } @else {
            {{ popoverContent10 }}
          }
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.undecided-content): Content and title types were undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branches that match their real types and remove the @let declarations. -->
    @let popoverContent11 = mixedContent;
    @let popoverTitle1 = mixedTitle;
    <button [dfPopover]="popover11" [dfPopoverDisabled]="!(popoverContent11) && !(popoverTitle1)">Undecided title</button>
    <df-popover #popover11>
      <ng-template>
        @if (popoverTitle1) {
          <df-popover-header>
            @if (typeof popoverTitle1 === 'object') {
              <ng-container [ngTemplateOutlet]="popoverTitle1" />
            } @else {
              {{ popoverTitle1 }}
            }
          </df-popover-header>
        }
        <df-popover-body>
          @if (typeof popoverContent11 === 'object') {
            <ng-container [ngTemplateOutlet]="popoverContent11" />
          } @else {
            {{ popoverContent11 }}
          }
        </df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover12" [dfPopoverDisabled]="!(maybeText)">Nullable content only</button>
    <df-popover #popover12>
      <ng-template>
        <df-popover-body>{{ maybeText }}</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover13" [dfPopoverDisabled]="!(maybeText) && !(knownTitle)">Nullable content with known title</button>
    <df-popover #popover13>
      <ng-template>
        @if (knownTitle) {
          <df-popover-header>{{ knownTitle }}</df-popover-header>
        }
        <df-popover-body>{{ maybeText }}</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <button [dfPopover]="popover14" [dfPopoverDisabled]="disabled || (!(emptyContent) && !(emptyTitle))">
      Both sides can be empty
    </button>
    <df-popover #popover14>
      <ng-template>
        @if (emptyTitle) {
          <df-popover-header>{{ emptyTitle }}</df-popover-header>
        }
        <df-popover-body>{{ emptyContent }}</df-popover-body>
      </ng-template>
    </df-popover>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.undecided-content): Title type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
    @let popoverTitle2 = unknownTitle;
    <button [dfPopover]="popover15">Unknown nullable title</button>
    <df-popover #popover15>
      <ng-template>
        @if (popoverTitle2) {
          <df-popover-header>
            @if (typeof popoverTitle2 === 'object') {
              <ng-container [ngTemplateOutlet]="$any(popoverTitle2)" />
            } @else {
              {{ popoverTitle2 }}
            }
          </df-popover-header>
        }
        <df-popover-body>Content</df-popover-body>
      </ng-template>
    </df-popover>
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
