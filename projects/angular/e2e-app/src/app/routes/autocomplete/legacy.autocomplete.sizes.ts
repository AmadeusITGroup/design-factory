import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import {
  DfManageBadgeEventsDirective,
  DfManageNavSelectDirective,
  DfOptionHighlightDirective
} from '@design-factory/design-factory/select';

@Component({
  imports: [
    FormsModule,
    NgSelectModule,
    DfManageBadgeEventsDirective,
    DfManageNavSelectDirective,
    DfOptionHighlightDirective
  ],
  template: `
    <div class="p-3 d-grid gap-5">
      @for (group of sizes; track group.size) {
        <section [id]="group.size" [attr.aria-labelledby]="group.size + '-heading'">
          <h2 [id]="group.size + '-heading'" class="fs-6">{{ group.size }}</h2>
          <div class="d-grid gap-3" [class.form-sm]="group.size === 'sm'" [class.form-lg]="group.size === 'lg'">
            @for (variant of group.variants; track variant.id) {
              <div class="select-example">
                <label [for]="group.size + '-' + variant.id" class="form-label">{{ variant.label }}</label>
                <ng-select
                  dfManageNavSelect
                  [labelForId]="group.size + '-' + variant.id"
                  [items]="items"
                  bindLabel="name"
                  bindValue="id"
                  [(ngModel)]="variant.value"
                  [searchable]="true"
                  [multiple]="variant.multiple"
                  [closeOnSelect]="!variant.multiple"
                  [clearSearchOnAdd]="true"
                  [class.form-control-sm]="group.size === 'sm'"
                  [class.form-control-lg]="group.size === 'lg'"
                  [ariaLabelDropdown]="variant.label"
                  placeholder="Select cities"
                  clearAllText="Clear selection"
                >
                  @if (variant.badges) {
                    <ng-template ng-label-tmp let-item="item" let-clear="clear">
                      <span
                        class="badge rounded-pill bg-neutral-soft df-closable"
                        [class.df-badge-sm]="group.size === 'sm'"
                        [class.df-badge-lg]="group.size === 'lg'"
                      >
                        {{ item.name }}
                        <button
                          type="button"
                          [attr.aria-label]="'Remove ' + item.name"
                          [dfManageBadgeEventsSelect]="[clear, item]"
                        >
                          <span aria-hidden="true" class="fa-light fa-times"></span>
                        </button>
                      </span>
                    </ng-template>
                  }
                  <ng-template ng-option-tmp let-item="item" let-item$="item$" let-search="searchTerm">
                    @if (variant.multiple) {
                      <span class="form-check">
                        <input
                          type="checkbox"
                          class="form-check-input"
                          [checked]="item$.selected"
                          tabindex="-1"
                          aria-hidden="true"
                        />
                        <span class="form-check-label" [dfOptionHighlight]="search">{{ item.name }}</span>
                      </span>
                    } @else {
                      <span [dfOptionHighlight]="search" [attr.aria-disabled]="item.disabled ? 'true' : null">{{
                        item.name
                      }}</span>
                    }
                  </ng-template>
                </ng-select>
              </div>
            }
          </div>
        </section>
      }
    </div>
  `
})
export class LegacyAutocompleteSizes {
  readonly sizes = ['sm', 'md', 'lg'].map((size) => ({
    size,
    variants: [
      {
        id: 'single',
        label: 'Single selection',
        multiple: false,
        badges: false,
        value: 'paris'
      },
      {
        id: 'multiple',
        label: 'Multiple selection',
        multiple: true,
        badges: false,
        value: ['paris', 'london'] as string | string[] | null
      },
      {
        id: 'badges',
        label: 'Multiple selection with badges',
        multiple: true,
        badges: true,
        value: ['paris', 'london'] as string | string[] | null
      }
    ]
  }));
  readonly items = [
    { id: 'paris', name: 'Paris' },
    { id: 'london', name: 'London' },
    { id: 'lyon', name: 'Lyon' },
    { id: 'rome', name: 'Rome' },
    { id: 'berlin', name: 'Berlin', disabled: true }
  ];
}
