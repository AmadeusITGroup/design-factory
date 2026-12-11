import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfButton } from '@design-factory/angular/button';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DfInput, DfAddonEnd, DfAddonStart, DfAddonText, DfInputGroup } from '@design-factory/angular/input';

@Component({
  selector: 'app-group-input',
  imports: [FormsModule, ReactiveFormsModule, DfInput, DfAddonEnd, DfAddonStart, DfAddonText, DfButton, DfFormField, DfInputGroup, DfLabel],
  template: `
    <form [formGroup]="form">
      <df-form-field class="mb-5">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-label i18n="@@news.search" class="d-inline-block">Search news</df-label>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-input-group class="mb-3">
            <span class="fa-light fa-search" aria-hidden="true"></span>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <input type="search" id="news-search"
            formControlName="search" placeholder="Search news" i18n-placeholder aria-label="Search news"  dfInput/>
        </df-input-group>
      </df-form-field>
    </form>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group role="search">
        <button class="icon-search pe-3"
          [id]="buttonId" data-test-id="search-button" [disabled]="disabled"
          (click)="search($event)" aria-label="Trigger search" i18n-aria-label dfAddonStart dfButton variant="neutral" appearance="outline"></button>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input type="text" name="query"
        [(ngModel)]="query" [disabled]="disabled" (keyup.enter)="search($event)"
        placeholder="Search" i18n-placeholder aria-label="Search"  dfInput/>
    </df-input-group>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input name="clearable" [(ngModel)]="query"  dfInput/>
      @if (query) {
          <!-- TODO(df-migration input.clear-review): Consider df-input-clear only after preserving this application-specific clear handler, visibility and submit behavior. Do not drop callbacks or other side effects. -->
          <button class="fa-times" (click)="clear()" dfAddonEnd dfButton variant="neutral" appearance="outline">
            <span class="visually-hidden" i18n="@@clear.search">Clear text</span>
          </button>
      }
      <button class="btn btn-primary" type="submit" (click)="search($event)" dfAddonEnd>Search</button>
    </df-input-group>

    @for (value of values; track $index; let i = $index) {
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-input-group>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input type="text" value="{{value}}" (change)="update($event, i)"  dfInput/>
        @if (values.length - 1 === i) {
          <span (click)="add()"><span class="fa-plus"></span></span>
        } @else {
          <span (click)="remove(i)"><span class="fa-minus"></span></span>
        }
      </df-input-group>
    }

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group class="custom-group" data-testid="sized-group" size="sm">
      <df-addon-text id="currency-prefix" dfAddonStart>USD</df-addon-text>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input aria-label="Amount text" aria-describedby="currency-prefix unit-suffix"  dfInput dfSize="sm"/>
      <df-addon-text id="unit-suffix" dfAddonEnd>{{ unit }}</df-addon-text>
      <button (click)="clear()" aria-label="Clear" dfAddonEnd dfButton variant="neutral" appearance="outline" type="submit" size="sm">Clear</button>
    </df-input-group>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group size="lg">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input value="Large"  dfInput/>
      <button type="reset" dfAddonEnd dfButton variant="neutral" appearance="outline" size="lg">Reset</button>
    </df-input-group>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group>
      <button class="btn btn-primary" #nativeButton (click)="nativeButton.focus()" type="button" dfAddonStart>Focus</button>
      <input dfInput [(value)]="query" />
    </df-input-group>

    <df-form-field>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="d-inline-block">Unclassed input</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-input-group>
<!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
<input id="unclassed"  dfInput/><df-addon-text dfAddonEnd>Suffix</df-addon-text></df-input-group>
    </df-form-field>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input  dfInput/>
      @for (action of actions; track action) {
        <button class="btn btn-primary" type="button" (click)="search($event)" dfAddonEnd>{{ action }}</button>
      } @empty {
        <df-addon-text dfAddonEnd>No actions</df-addon-text>
      }
    </df-input-group>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input  dfInput/>
      @switch (unit) {
        @case ('items') { <df-addon-text dfAddonEnd>items</df-addon-text> }
        @default { <df-addon-text dfAddonEnd>other</df-addon-text> }
      }
    </df-input-group>
  `
})
export class GroupInputComponent {
  form = new FormGroup({ search: new FormControl('', { nonNullable: true }) });
  query = '';
  disabled = false;
  buttonId = 'search-button';
  unit = 'items';
  values = [''];
  actions = ['Search'];
  clearCalls = 0;
  search(_event: Event) {}
  clear() { this.query = ''; this.clearCalls++; }
  update(_event: Event, _index: number) {}
  add() { this.values.push(''); }
  remove(index: number) { this.values.splice(index, 1); }
}
