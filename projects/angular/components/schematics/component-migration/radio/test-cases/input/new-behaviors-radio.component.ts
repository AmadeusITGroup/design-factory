import { Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-new-behaviors-radio',
  template: `
    <fieldset>
      <input class="form-check-input" type="radio" value="economy" />
    </fieldset>

    <div class="form-check">
      <input class="form-check-input" type="radio" value="a" [formField]="unlabeledField" />
    </div>
    <div class="form-check">
      <input class="form-check-input" type="radio" value="b" [formField]="unlabeledField" />
    </div>

    <ng-container *ngTemplateOutlet="sharedTemplate"></ng-container>
    <ng-container *ngTemplateOutlet="sharedTemplate"></ng-container>
    <ng-template #sharedTemplate>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="shared-a" value="a" [formField]="sharedField" />
        <label class="form-check-label" for="shared-a">Option A</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="shared-b" value="b" [formField]="sharedField" />
        <label class="form-check-label" for="shared-b">Option B</label>
      </div>
    </ng-template>

    @for (option of loopOptions; track option.id) {
      <div class="form-check">
        <input class="form-check-input" type="radio" [value]="option.id" [formField]="loopField" />
        <label class="form-check-label">{{ option.label }}</label>
      </div>
    }
  `,
  imports: [FormField, NgTemplateOutlet]
})
export class NewBehaviorsRadioComponent {
  unlabeledField = form(signal('a'));
  sharedField = form(signal('a'));
  loopField = form(signal('first'));
  loopOptions = [
    { id: 'first', label: 'First' },
    { id: 'second', label: 'Second' }
  ];
}
