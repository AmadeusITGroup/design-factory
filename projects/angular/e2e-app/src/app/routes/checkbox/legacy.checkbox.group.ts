import { Component, computed, signal } from '@angular/core';
import { applyEach, form, FormField, validate } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  template: `
    <div id="group-component" class="row g-0">
      <div id="group-simple" class="col-lg-5 mb-lg-auto mb-5 col-12">
        <form>
          <fieldset>
            <legend>Select your option(s)</legend>
            <div class="ms-2">
              <div class="form-check">
                <input class="form-check-input" type="checkbox" id="checkbox-group-simple-1" checked />
                <label class="form-check-label" for="checkbox-group-simple-1">Option 1</label>
              </div>
              <div class="form-check">
                <input class="form-check-input" type="checkbox" id="checkbox-group-simple-2" checked />
                <label class="form-check-label" for="checkbox-group-simple-2">Option 2</label>
              </div>
              <div class="form-check">
                <input class="form-check-input" type="checkbox" id="checkbox-group-simple-3" checked />
                <label class="form-check-label" for="checkbox-group-simple-3">Option 3</label>
              </div>
            </div>
          </fieldset>
        </form>
      </div>

      <div id="group-validation" class="col-lg-7 mb-lg-auto mb-5 col-12">
        <form novalidate>
          <fieldset>
            <legend>
              Select your option(s)
              <span class="mandatory-indicator" aria-hidden="true">*</span>
            </legend>
            <div class="form-check">
              <input
                class="form-check-input"
                type="checkbox"
                id="checkbox-group-master"
                [checked]="exampleChecked()"
                [indeterminate]="exampleIndeterminate()"
                (click)="onMasterCheckboxExampleClick($event)"
                [class.is-invalid]="noOptionSelected()"
                [attr.aria-describedby]="checkboxDescribedby()"
              />
              <label class="form-check-label" for="checkbox-group-master">Options summary</label>

              <div class="mt-3">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    id="checkbox-group-validation-1"
                    [formField]="form.checkboxArray[0]"
                    [class.is-invalid]="noOptionSelected()"
                    [attr.aria-describedby]="checkboxDescribedby()"
                  />
                  <label class="form-check-label" for="checkbox-group-validation-1">Option 1</label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    id="checkbox-group-validation-2"
                    [formField]="form.checkboxArray[1]"
                    [class.is-invalid]="noOptionSelected()"
                    [attr.aria-describedby]="checkboxDescribedby()"
                  />
                  <label class="form-check-label" for="checkbox-group-validation-2">Option 2</label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    id="checkbox-group-validation-3"
                    [formField]="form.checkboxArray[2]"
                    [class.is-invalid]="noOptionSelected()"
                    [attr.aria-describedby]="checkboxDescribedby()"
                  />
                  <label class="form-check-label" for="checkbox-group-validation-3">Option 3</label>
                </div>
              </div>
              <div class="invalid-feedback d-block small" id="checkbox-group-error">Error message goes here</div>
            </div>
          </fieldset>
          <div class="form-text text-muted">
            <span class="mandatory-indicator" aria-hidden="true">*</span>
            Select at least 1 option.
            <br />
            This is a help message.
          </div>
        </form>
      </div>
    </div>
  `
})
export class LegacyCheckboxGroup {
  private readonly model = signal({
    checkboxArray: [true, false, true]
  });

  readonly form = form(this.model, (schemaPath) => {
    validate(schemaPath.checkboxArray, ({ value }) =>
      value().find((selected: boolean) => selected)
        ? null
        : { kind: 'customError', message: 'At least one option must be selected' }
    );
    applyEach(schemaPath.checkboxArray, (itemPath) => {
      validate(itemPath, () =>
        this.form
          .checkboxArray()
          .value()
          .find((selected: boolean) => selected)
          ? null
          : { kind: 'customError', message: 'At least one option must be selected' }
      );
    });
  });

  readonly exampleChecked = computed(() => this.model().checkboxArray.every((selected: boolean) => selected));
  readonly exampleIndeterminate = computed(
    () => !this.exampleChecked() && this.model().checkboxArray.some((selected: boolean) => selected)
  );
  readonly noOptionSelected = computed(() => this.form.checkboxArray().invalid());
  readonly checkboxDescribedby = computed(() => (this.noOptionSelected() ? 'checkbox-group-error' : undefined));

  onMasterCheckboxExampleClick($event: MouseEvent) {
    this.model.set({
      checkboxArray: this.model().checkboxArray.map(() => ($event.target as HTMLInputElement).checked)
    });
    this.form().markAsTouched();
  }
}
