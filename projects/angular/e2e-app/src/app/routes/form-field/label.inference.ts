import { Component } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  imports: [DfLabel, DfInput],
  template: `
    <div class="layout">
      <div class="field">
        <df-label [for]="smallRequiredInput" id="small-required-label">Small inferred required</df-label>
        <input #smallRequiredInput id="small-required-input" dfInput dfSize="sm" required />
      </div>
      <div class="field">
        <df-label [for]="mediumOptionalInput">Medium inferred optional</df-label>
        <input #mediumOptionalInput id="medium-optional-input" dfInput />
      </div>
      <div class="field">
        <df-label [for]="largeOptionalInput">Large inferred optional</df-label>
        <input #largeOptionalInput id="large-optional-input" dfInput dfSize="lg" />
      </div>
      <div class="field">
        <df-label [for]="hiddenRequiredInput" [required]="false" id="hidden-required-label"
          >Required without indicator</df-label
        >
        <input #hiddenRequiredInput id="hidden-required-input" dfInput required />
      </div>
    </div>
  `,
  styles: `
    .layout,
    .field {
      display: flex;
      flex-direction: column;
    }

    .layout {
      width: 30rem;
      padding: var(--df-spacing-4);
      gap: var(--df-spacing-4);
    }

    .field {
      gap: var(--df-spacing-2);
    }
  `
})
export class LabelInference {}
