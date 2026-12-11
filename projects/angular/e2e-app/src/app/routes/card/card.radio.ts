import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { DfCardBody, DfCardCaption, DfCardHeader, DfCardRadio, DfCardRadioGroup } from '@design-factory/angular/card';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  imports: [
    DfCardBody,
    DfCardCaption,
    DfCardHeader,
    DfCardRadio,
    DfCardRadioGroup,
    DfError,
    DfFormField,
    DfLabel,
    ReactiveFormsModule
  ],
  styleUrls: ['./card.demo.scss'],
  template: `
    <div id="card-radio" class="card-stage">
      <fieldset>
        <legend>Choose a plan</legend>
        <df-card-radio-group
          class="card-choice-gallery"
          aria-label="Plans"
          hideRadioButton
          [(value)]="selectedPlan"
          (touch)="radioTouches.update((n) => n + 1)"
        >
          <df-card-radio data-testid="radio-selected" value="starter" [hideRadioButton]="false">
            <df-card-header>Starter</df-card-header>
            <df-card-body>
              <df-card-caption>For small projects. Free</df-card-caption>
            </df-card-body>
          </df-card-radio>
          <df-card-radio data-testid="radio-hidden" value="team">
            <df-card-header>Team</df-card-header>
            <df-card-body>
              <df-card-caption>For growing teams.</df-card-caption>
            </df-card-body>
          </df-card-radio>
          <df-card-radio data-testid="radio-disabled" value="enterprise" [disabled]="true" [hideRadioButton]="false">
            <df-card-header>Enterprise</df-card-header>
            <df-card-body>
              <df-card-caption>Currently unavailable.</df-card-caption>
            </df-card-body>
          </df-card-radio>
        </df-card-radio-group>
      </fieldset>
    </div>
    <output id="selected-plan">Selected plan: {{ selectedPlan() }}</output>
    <df-form-field>
      <df-label>Required choice</df-label>
      <df-card-radio-group data-testid="radio-invalid" [formControl]="requiredPlan" [alwaysShowInvalid]="true">
        <df-card-radio value="first">
          <df-card-header>Required plan</df-card-header>
        </df-card-radio>
      </df-card-radio-group>
      <df-error on="required" id="required-plan-error">Choose a plan.</df-error>
    </df-form-field>
    <output id="touches">Radio touches: {{ radioTouches() }}</output>
  `
})
export class CardRadio {
  readonly selectedPlan = signal('starter');
  readonly requiredPlan = new FormControl('', Validators.required);
  readonly radioTouches = signal(0);
}
