import { Component, input } from '@angular/core';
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
      @for (variant of variants; track variant.id) {
        <div class="select-example">
          <label [for]="variant.id" class="form-label">{{ variant.label }}</label>
          <ng-select
            dfManageNavSelect
            [labelForId]="variant.id"
            [items]="items"
            bindLabel="name"
            bindValue="id"
            [(ngModel)]="variant.value"
            [searchable]="true"
            [multiple]="variant.multiple"
            [closeOnSelect]="!variant.multiple"
            [clearSearchOnAdd]="true"
            [disabled]="state() === 'disabled'"
            [attr.aria-disabled]="state() === 'disabled' ? 'true' : null"
            [readonly]="state() === 'readonly'"
            [class.df-ng-select-readonly]="state() === 'readonly'"
            [class.is-invalid]="state() === 'invalid'"
            [inputAttrs]="
              state() === 'invalid' ? { 'aria-invalid': 'true', 'aria-describedby': variant.id + '-error' } : {}
            "
            [ariaLabelDropdown]="variant.label"
            placeholder="Select cities"
            clearAllText="Clear selection"
          >
            @if (variant.badges) {
              <ng-template ng-label-tmp let-item="item" let-clear="clear">
                <span
                  class="badge rounded-pill bg-neutral-soft"
                  [class.disabled]="state() === 'disabled'"
                  [class.df-closable]="state() !== 'disabled' && state() !== 'readonly'"
                >
                  {{ item.name }}
                  @if (state() !== 'disabled' && state() !== 'readonly') {
                    <button
                      type="button"
                      [attr.aria-label]="'Remove ' + item.name"
                      [dfManageBadgeEventsSelect]="[clear, item]"
                    >
                      <span aria-hidden="true" class="fa-light fa-times"></span>
                    </button>
                  }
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
          @if (state() === 'invalid') {
            <div [id]="variant.id + '-error'" class="invalid-feedback d-block">Please provide a valid selection.</div>
          }
        </div>
      }
    </div>
  `
})
export class LegacyAutocompleteVariants {
  readonly state = input('default');
  readonly variants = [
    {
      id: 'single',
      label: 'Single selection',
      multiple: false,
      badges: false,
      value: 'paris' as string | string[] | null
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
  ];
  readonly items = [
    { id: 'paris', name: 'Paris' },
    { id: 'london', name: 'London' },
    { id: 'lyon', name: 'Lyon' },
    { id: 'rome', name: 'Rome' },
    { id: 'berlin', name: 'Berlin', disabled: true }
  ];
}
