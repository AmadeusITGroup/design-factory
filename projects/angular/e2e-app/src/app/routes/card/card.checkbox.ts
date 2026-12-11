import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { apply, form, FormField } from '@angular/forms/signals';
import {
  DfCardBody,
  DfCardCaption,
  DfCardHeader,
  DfCardCheckbox,
  DfCardCheckboxGroup
} from '@design-factory/angular/card';
import { atLeastOneChecked } from '@design-factory/angular/checkbox';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  imports: [
    DfCardBody,
    DfCardCaption,
    DfCardHeader,
    DfCardCheckbox,
    DfCardCheckboxGroup,
    DfError,
    DfFormField,
    DfLabel,
    FormField,
    ReactiveFormsModule
  ],
  styleUrls: ['./card.demo.scss'],
  template: `
    <div id="card-checkbox" class="card-stage">
      <fieldset>
        <legend>Choose features</legend>
        <df-card-checkbox-group class="card-choice-gallery" aria-label="Features" hideCheckboxButton>
          <df-card-checkbox
            data-testid="checkbox-selected"
            [hideCheckboxButton]="false"
            [(checked)]="analyticsChecked"
            (touch)="checkboxTouches.update((n) => n + 1)"
          >
            <df-card-header>Analytics</df-card-header>
            <df-card-body>
              <df-card-caption>Usage reports.</df-card-caption>
            </df-card-body>
          </df-card-checkbox>
          <df-card-checkbox data-testid="checkbox-hidden" [(checked)]="backupsChecked">
            <df-card-header>Backups</df-card-header>
            <df-card-body>
              <df-card-caption>Keep a copy of your data.</df-card-caption>
            </df-card-body>
          </df-card-checkbox>
          <df-card-checkbox
            data-testid="checkbox-disabled"
            [checked]="false"
            [disabled]="true"
            [hideCheckboxButton]="false"
          >
            <df-card-header>Exports</df-card-header>
            <df-card-body>
              <df-card-caption>Currently unavailable.</df-card-caption>
            </df-card-body>
          </df-card-checkbox>
        </df-card-checkbox-group>
      </fieldset>
    </div>
    <output id="selected-features">Analytics: {{ analyticsChecked() }}; Backups: {{ backupsChecked() }}</output>
    <df-form-field>
      <df-label>Required confirmation</df-label>
      <df-card-checkbox data-testid="checkbox-invalid" [formControl]="accepted" [alwaysShowInvalid]="true">
        <df-card-header>Accept terms</df-card-header>
      </df-card-checkbox>
      <df-error on="required" id="required-checkbox-error">Accept the terms.</df-error>
    </df-form-field>
    <df-form-field>
      <df-label>Required extras</df-label>
      <df-card-checkbox-group
        data-testid="checkbox-group-invalid"
        class="card-choice-gallery"
        [formField]="extrasField"
        [alwaysShowInvalid]="true"
      >
        <df-card-checkbox [formField]="extrasField.insurance">
          <df-card-header>Insurance</df-card-header>
        </df-card-checkbox>
        <df-card-checkbox [formField]="extrasField.support" hideCheckboxButton>
          <df-card-header>Support</df-card-header>
        </df-card-checkbox>
      </df-card-checkbox-group>
      <df-error on="atLeastOneChecked" id="required-extras-error">Choose at least one extra.</df-error>
    </df-form-field>
    <output id="touches">Checkbox touches: {{ checkboxTouches() }}</output>
  `
})
export class CardCheckbox {
  readonly analyticsChecked = signal(true);
  readonly backupsChecked = signal(false);
  readonly accepted = new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue });
  readonly extras = signal({ insurance: false, support: false });
  readonly extrasField = form(this.extras, (schemaPath) => {
    apply(schemaPath, atLeastOneChecked);
  });
  readonly checkboxTouches = signal(0);
}
