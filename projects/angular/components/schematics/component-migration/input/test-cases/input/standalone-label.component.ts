import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'app-standalone-label',
  imports: [FormsModule, NgSelectModule],
  template: `
    <div class="mb-5">
      <label for="tag-selector" class="form-label" i18n="@@tags.label">Tags</label>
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
      <label class="form-label" [attr.for]="selectionId">Small selection</label>
      <ng-select class="form-control-sm" [labelForId]="selectionId" [items]="items" [readonly]="true" />
    </div>

    <div class="mb-5 form-lg">
      <label class="form-label" for="selection-{{ index }}">Large selection</label>
      <ng-select class="form-control-lg" [labelForId]="'selection-' + index" [items]="items"
        [ngModel]="selected" [disabled]="true" />
    </div>

    <label for="native-selection">Native selection</label>
    <select id="native-selection" class="form-control"><option>Option</option></select>

    <label class="form-label" [attr.for]="externalId">Runtime-rendered control</label>
  `
})
export class StandaloneLabelComponent {
  selected = ['AAA'];
  items = ['AAA', 'BBB'];
  selectionId = 'small-selection';
  index = 0;
  externalId = 'external-control';
}
