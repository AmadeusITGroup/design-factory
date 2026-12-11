import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfFormField } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';

@Component({
  imports: [DfCheckbox, DfFormField],
  styles: [
    `
      /* TODO(df-migration checkbox.style): [human] Legacy checkbox selector uses .form-check-input. Review the style mapping in .df-migration/checkbox/guide.md. */ .form-check-input:focus {
        outline: 0;
      }
    `
  ],
  template: `
    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field *ngIf="showUpdates"
      data-testid="updates-checkbox"
      [attr.aria-describedby]="updatesDescription" class="mt-3 custom-checkbox-layout">
  <df-checkbox id="updates" aria-label="Receive updates" [checked]="updates" i18n-aria-label="@@checkbox.updates.ariaLabel" i18n="@@checkbox.updates">Receive updates</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox id="state-control" [checked]="dynamicChecked">State control</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox id="bare-i18n" i18n>Bare i18n</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox id="described-i18n" i18n="checkbox|Description@@checkbox.described">Described i18n</df-checkbox>
</df-form-field>
  `
})
export class BasicCheckboxComponent {
  readonly showUpdates = true;
  readonly updatesDescription = 'updates-description';
  readonly updates = false;
  readonly dynamicChecked = false;
}
