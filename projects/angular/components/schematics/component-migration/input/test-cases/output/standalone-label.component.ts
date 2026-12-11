import { DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'app-standalone-label',
  imports: [FormsModule, NgSelectModule, DfLabel],
  template: `
    <div class="mb-5">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label for="tag-selector" class="mb-3" i18n="@@tags.label">Tags</df-label>
      <ng-select class="df-selectno-arrow form-control" labelForId="tag-selector"
        name="tags" [(ngModel)]="selected" [items]="items" [addTag]="true" [multiple]="true" [isOpen]="false">
        <ng-template ng-label-tmp let-item="item" let-clear="clear">
          <div class="badge rounded-pill df-closable me-2 bg-neutral-soft">
            {{ item }}
            <button type="button" (click)="clear(item)">
              <span class="visually-hidden">Remove {{ item }}</span>
            </button>
          </div>
        </ng-template>
      </ng-select>
    </div>

    <div class="mb-5 form-sm">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="mb-3" [for]="selectionId" size="sm">Small selection</df-label>
      <ng-select class="form-control-sm" [labelForId]="selectionId" [items]="items" [readonly]="true" />
    </div>

    <div class="mb-5 form-lg">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="mb-3" for="selection-{{ index }}" size="lg">Large selection</df-label>
      <ng-select class="form-control-lg" [labelForId]="'selection-' + index" [items]="items"
        [ngModel]="selected" [disabled]="true" />
    </div>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label for="native-selection" class="d-inline-block">Native selection</df-label>
    <select id="native-selection" class="form-control"><option>Option</option></select>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="mb-3" [for]="externalId">Runtime-rendered control</df-label>
  `
})
export class StandaloneLabelComponent {
  selected = ['AAA'];
  items = ['AAA', 'BBB'];
  selectionId = 'small-selection';
  index = 0;
  externalId = 'external-control';
}
