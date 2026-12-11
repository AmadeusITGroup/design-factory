import { Component, computed, signal } from '@angular/core';
import { applyEach, form, FormField, validate } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-checkbox-deprecated-group',
  templateUrl: './checkbox-group.html',
  imports: [FormField]
})
export class NgbdCheckboxGroup {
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

  readonly checkboxDescribedby = computed(() =>
    this.noOptionSelected() ? 'checkbox-group-example-errormessage' : undefined
  );

  onMasterCheckboxExampleClick($event: MouseEvent) {
    this.model.set({
      checkboxArray: this.model().checkboxArray.map(() => ($event.target as HTMLInputElement).checked)
    });
    this.form().markAsTouched();
  }
}
