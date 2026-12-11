import { DfPopover, DfPopoverAnchor, DfPopoverBody } from '@design-factory/angular/popover';
import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
// TODO(df-migration popover.legacy-import): Legacy NgbPopoverModule remains for second-pass verification. Remove it after confirming no legacy popover APIs need it.
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'app-structural-popover',
  imports: [CommonModule, NgbPopoverModule, DfPopover, DfPopoverAnchor, DfPopoverBody, NgTemplateOutlet],
  template: `
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <ng-container *ngIf="visible">
      <button [dfPopover]="popover">NgIf</button>
      <df-popover #popover>
        <ng-template>
          <df-popover-body>Visible content</df-popover-body>
        </ng-template>
      </df-popover>
    </ng-container>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
    <ng-container *ngFor="let item of items; let index = index">
      @let popoverContent = item;
      <button [dfPopover]="popover1" [dfPopoverDisabled]="!(popoverContent)">
        {{ index }}: {{ item }}
      </button>
      <df-popover #popover1>
        <ng-template>
          <df-popover-body>
            @if (typeof popoverContent === 'object') {
              <ng-container [ngTemplateOutlet]="popoverContent" />
            } @else {
              {{ popoverContent }}
            }
          </df-popover-body>
        </ng-template>
      </df-popover>
    </ng-container>
    <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
    <ng-container *ngIf="selectedItem as selected">
      @let popoverContent1 = selected;
      <button [dfPopover]="popover2" [dfPopoverDisabled]="!(popoverContent1)">NgIf alias</button>
      <df-popover #popover2>
        <ng-template>
          <df-popover-body>
            @if (typeof popoverContent1 === 'object') {
              <ng-container [ngTemplateOutlet]="popoverContent1" />
            } @else {
              {{ popoverContent1 }}
            }
          </df-popover-body>
        </ng-template>
      </df-popover>
    </ng-container>
    @if (visible) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <button [dfPopover]="popover3">Inside if</button>
      <df-popover #popover3>
        <ng-template>
          <df-popover-body>Already inside an if block</df-popover-body>
        </ng-template>
      </df-popover>
    }
    @for (item of items; track item) {
      <!-- TODO(df-migration popover.review): This popover was migrated automatically. Verify behavior and visual appearance. -->
      <!-- TODO(df-migration popover.undecided-content): Content type was undecidable: objects (TemplateRef values) are rendered through ngTemplateOutlet and all other values as text. Keep only the branch that matches its real type and remove the @let declaration. -->
      @let popoverContent2 = item;
      <button [dfPopover]="popover4" [dfPopoverDisabled]="!(popoverContent2)">Inside for</button>
      <df-popover #popover4>
        <ng-template>
          <df-popover-body>
            @if (typeof popoverContent2 === 'object') {
              <ng-container [ngTemplateOutlet]="popoverContent2" />
            } @else {
              {{ popoverContent2 }}
            }
          </df-popover-body>
        </ng-template>
      </df-popover>
    }
  `
})
export class StructuralPopoverComponent {
  visible = true;
  items = ['first', 'second'];
  selectedItem?: string;
}
