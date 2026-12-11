import { Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-partially-migrated-radio',
  template: `
    <fieldset role="radiogroup" aria-labelledby="unsupported-wrapper-group">
      <legend id="unsupported-wrapper-group">Unsupported wrapper</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="unsupported-a" value="a" [formField]="field" />
        <label class="form-check-label" for="unsupported-a">Option A</label>
        <span class="badge">extra</span>
      </div>
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="dynamic-outlet-group">
      <legend id="dynamic-outlet-group">Dynamic outlet</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="dynamic-outlet-a" value="a" [formField]="field" />
        <label class="form-check-label" for="dynamic-outlet-a">Option A</label>
      </div>
      <ng-container *ngTemplateOutlet="getDynamicTemplate()"></ng-container>
    </fieldset>

    <fieldset role="radiogroup" aria-labelledby="mixed-if-branch-group">
      <legend id="mixed-if-branch-group">Mixed if branch</legend>
      @if (useExpressOption) {
        <div class="form-check">
          <input class="form-check-input" type="radio" id="mixed-if-branch-a" value="a" [formField]="field" />
          <label class="form-check-label" for="mixed-if-branch-a">Option A</label>
        </div>
      } @else {
        <div class="form-check">
          <input class="form-check-input" type="radio" id="mixed-if-branch-b" value="b" [formField]="field" />
          <label class="form-check-label" for="mixed-if-branch-b">Option B</label>
          <span class="badge">extra</span>
        </div>
      }
    </fieldset>
  `,
  imports: [FormField, NgTemplateOutlet]
})
export class PartiallyMigratedRadioComponent {
  field = form(signal('a'));
  useExpressOption = true;

  getDynamicTemplate() {
    return null;
  }
}
