import { Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-skipped-radio',
  template: `
    <!-- TODO(df-migration radio.mixed-form-binding): [human] Radio items use mixed value-binding patterns, or a checked handler could not be rewritten safely. Review the group manually. -->
    <fieldset role="radiogroup" aria-labelledby="mixed-group">
      <legend id="mixed-group">Mixed bindings</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="mixed-a" value="a" [formField]="field" />
        <label class="form-check-label" for="mixed-a">Option A</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="mixed-b" value="b" [formControl]="control" />
        <label class="form-check-label" for="mixed-b">Option B</label>
      </div>
    </fieldset>

    <!-- TODO(df-migration radio.dynamic-name): Radio name binding could not be migrated safely. Hoist a uniform name onto df-radio-group after verifying the intended grouping. -->
    <fieldset role="radiogroup" aria-labelledby="dynamic-name-group">
      <legend id="dynamic-name-group">Dynamic name</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="dynamic-name-a" value="a" [(ngModel)]="field().value" [name]="firstName" />
        <label class="form-check-label" for="dynamic-name-a">Option A</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="dynamic-name-b" value="b" [(ngModel)]="field().value" [name]="secondName" />
        <label class="form-check-label" for="dynamic-name-b">Option B</label>
      </div>
    </fieldset>

  `,
  imports: [ReactiveFormsModule, FormsModule, FormField]
})
export class SkippedRadioComponent {
  field = form(signal('a'));
  control = new FormControl('a');
  firstName = 'group-a';
  secondName = 'group-b';
}
