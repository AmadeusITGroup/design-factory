import { DfAddonEnd, DfInput, DfInputClear, DfInputGroup } from '@design-factory/angular/input';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfButton } from '@design-factory/angular/button';
import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-clear-input',
  imports: [FormField, DfAddonEnd, DfButton, DfFormField, DfInput, DfInputClear, DfInputGroup, DfLabel],
  template: `
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="mb-3" for="clear-text">Input with clearance</df-label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group class="mb-5">
      <!-- TODO(df-migration input.native-reference): #textInput now resolves to DfInput instead of HTMLInputElement. Review template and TypeScript consumers: focus() is supported, but native blur(), select(), value access and view queries may need adapting. -->
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input type="text" id="clear-text" [formField]="textForm"
        #textInput  dfInput/>
        <!-- TODO(df-migration input.clear-review): df-input-clear already resets and focuses its input and handles empty/disabled/readonly state. Review the retained click handler and visibility binding; remove redundant code only after checking model synchronization and application side effects. -->
        <df-input-clear
          (click)="text.set(''); textInput.focus(); $event.preventDefault()" [class.df-is-empty]="text() === ''" aria-label="Clear text"></df-input-clear>
    </df-input-group>

    <df-form-field size="sm">
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label>Search with clearance</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-input-group class="mb-5">
        <span class="fa-light fa-search"></span>
        <!-- TODO(df-migration input.native-reference): #searchInput now resolves to DfInput instead of HTMLInputElement. Review template and TypeScript consumers: focus() is supported, but native blur(), select(), value access and view queries may need adapting. -->
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <input type="search" id="clear-search" [formField]="searchForm"
          #searchInput  dfInput/>
          <!-- TODO(df-migration input.clear-review): df-input-clear already resets and focuses its input and handles empty/disabled/readonly state. Review the retained click handler and visibility binding; remove redundant code only after checking model synchronization and application side effects. -->
          <df-input-clear
            (click)="query.set(''); searchInput.focus(); $event.preventDefault()" [class.df-is-empty]="query() === ''" aria-label="Clear search" i18n-aria-label="@@clear.search"></df-input-clear>
      </df-input-group>
    </df-form-field>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input [formField]="searchForm"  dfInput/>
        <!-- TODO(df-migration input.clear-review): Consider df-input-clear only after preserving this application-specific clear handler, visibility and submit behavior. Do not drop callbacks or other side effects. -->
        <button class="fa-times" aria-label="Clear" (click)="clear()" dfAddonEnd dfButton variant="neutral" appearance="outline"> </button>
    </df-input-group>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input [formField]="textForm"  dfInput/>
      <!-- TODO(df-migration input.clear-review): df-input-clear already resets and focuses its input and handles empty/disabled/readonly state. Review the retained click handler and visibility binding; remove redundant code only after checking model synchronization and application side effects. -->
      <df-input-clear
        [aria-label]="clearLabel" (click)="text.set('')"></df-input-clear>
    </df-input-group>
  `
})
export class ClearInputComponent {
  readonly text = signal('');
  readonly textForm = form(this.text);
  readonly query = signal('');
  readonly searchForm = form(this.query);
  clearLabel = 'Clear value';
  clearCalls = 0;
  clear() { this.query.set(''); this.clearCalls++; }
}
