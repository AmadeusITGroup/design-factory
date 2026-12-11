import { DfCheckbox, DfCheckboxGroup } from '@design-factory/angular/checkbox';
import { DfCheckboxButton, DfCheckboxButtonGroup } from '@design-factory/angular/buttongroup/checkbox';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';

@Component({
  imports: [DfCheckbox, DfCheckboxButton, DfCheckboxButtonGroup, DfCheckboxGroup, DfFormField, DfLabel],
  template: `
    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field *ngIf="showChannels">
  <df-label>Channels</df-label>
  <df-checkbox-group>
    <df-checkbox id="email" formControlName="email" i18n="@@checkbox.email">Email</df-checkbox>
    <df-checkbox id="sms" formControlName="sms">SMS</df-checkbox>
  </df-checkbox-group>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-checkbox-button-group aria-label="Content types"
      role="group"
      *ngIf="showContentTypes"
      data-testid="content-types" class="custom-checkbox-buttons" appearance="outline" spaced size="sm">
  <df-checkbox-button id="images" formControlName="images" i18n="@@checkbox.images">Images</df-checkbox-button>
  <df-checkbox-button id="videos" formControlName="videos">Videos</df-checkbox-button>
</df-checkbox-button-group>
  `
})
export class GroupedCheckboxComponent {
  readonly showChannels = true;
  readonly showContentTypes = true;
}
