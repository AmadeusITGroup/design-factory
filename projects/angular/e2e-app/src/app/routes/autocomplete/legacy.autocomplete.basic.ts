import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { DfOptionHighlightDirective } from '@design-factory/design-factory/select';

@Component({
  imports: [FormsModule, NgSelectModule, DfOptionHighlightDirective],
  template: `
    <div class="p-3">
      <label for="cities" class="form-label">Cities</label>
      <ng-select
        labelForId="cities"
        [items]="items"
        bindLabel="name"
        bindValue="id"
        [(ngModel)]="value"
        [searchable]="true"
        ariaLabelDropdown="Cities"
        placeholder="Select cities"
        clearAllText="Clear selection"
      >
        <ng-template ng-option-tmp let-item="item" let-search="searchTerm">
          <span [dfOptionHighlight]="search" [attr.aria-disabled]="item.disabled ? 'true' : null">{{ item.name }}</span>
        </ng-template>
      </ng-select>
    </div>
  `
})
export class LegacyAutocompleteBasic {
  readonly value = signal<string | null>(null);
  readonly items = [
    { id: 'paris', name: 'Paris' },
    { id: 'london', name: 'London' },
    { id: 'lyon', name: 'Lyon' },
    { id: 'rome', name: 'Rome' },
    { id: 'berlin', name: 'Berlin', disabled: true }
  ];
}
