import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-partially-migrated-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="unsupported-wrapper-group">
      <df-label id="unsupported-wrapper-group">Unsupported wrapper</df-label>
      <df-radio-group [formField]="field">
        <df-radio value="a" id="unsupported-a">Option A</df-radio>
        <span class="badge">extra</span>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="dynamic-outlet-group">
      <df-label id="dynamic-outlet-group">Dynamic outlet</df-label>
      <df-radio-group [formField]="field">
        <df-radio value="a" id="dynamic-outlet-a">Option A</df-radio>
      <ng-container *ngTemplateOutlet="getDynamicTemplate()"></ng-container>
      </df-radio-group>
    </df-form-field>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-form-field aria-labelledby="mixed-if-branch-group">
      <df-label id="mixed-if-branch-group">Mixed if branch</df-label>
      <df-radio-group [formField]="field">
      @if (useExpressOption) {
          <df-radio value="a" id="mixed-if-branch-a">Option A</df-radio>
      } @else {
          <df-radio value="b" id="mixed-if-branch-b">Option B</df-radio>
          <span class="badge">extra</span>
      }
      </df-radio-group>
    </df-form-field>
  `,
  imports: [FormField, NgTemplateOutlet, DfRadio, DfRadioGroup, DfFormField, DfLabel]
})
export class PartiallyMigratedRadioComponent {
  field = form(signal('a'));
  useExpressOption = true;

  getDynamicTemplate() {
    return null;
  }
}
