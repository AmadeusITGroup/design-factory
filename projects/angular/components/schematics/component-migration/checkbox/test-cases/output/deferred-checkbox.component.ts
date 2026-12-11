import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfFormField } from '@design-factory/angular/form-field';
import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';

const INDIRECT_IMPORTS = [NgTemplateOutlet];

@Component({
  selector: 'app-deferred-checkbox',
  imports: [NgTemplateOutlet, DfCheckbox, DfFormField],
  template: `
    @if (showConditional) {
      <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
      <df-form-field>
  <df-checkbox id="conditional" [checked]="conditional">Conditional</df-checkbox>
</df-form-field>
    }

    @for (option of options; track option.id) {
      <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
      <df-form-field>
  <df-checkbox [id]="option.id" [checked]="option.selected">{{ option.label }}</df-checkbox>
</df-form-field>
    }

    <ul class="field-list">
      @for (column of options; track column.id) {
        <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
        <li>
  <df-form-field>
    <df-checkbox [id]="column.id" [checked]="column.selected">{{ column.label }}</df-checkbox>
  </df-form-field>
</li>
      }
    </ul>

    <ng-container *ngTemplateOutlet="checkboxTemplate"></ng-container>
    <ng-template #checkboxTemplate>
      <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
      <df-form-field>
  <df-checkbox id="template" [checked]="templateSelected">Template checkbox</df-checkbox>
</df-form-field>
    </ng-template>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox id="rich-label">Rich <strong>projected</strong> label</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.unsupported-structure): [human] Legacy checkbox markup was not migrated because its structure or bindings require review. -->
    <!-- TODO(df-migration checkbox.unsupported-reason): Not migrated because: native (change) handler reads the Event object, but checkedChange emits a boolean — migrate the template AND refactor the handler to take that boolean (change its signature to (checked: boolean) and drop the $event.target.checked read), or drop the handler if the form binding already tracks the value. -->
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="native-event" (change)="recordNativeEvent($event)" />
      <label class="form-check-label" for="native-event">Native event</label>
    </div>

    <!-- TODO(df-migration checkbox.unsupported-structure): [human] Legacy checkbox markup was not migrated because its structure or bindings require review. -->
    <!-- TODO(df-migration checkbox.unsupported-reason): Not migrated because: label "for"/"prefixFor" does not match the input "id"/"prefixId". -->
    <div class="form-check">
      <input class="form-check-input" type="checkbox" prefixId="input-prefix" />
      <label class="form-check-label" prefixFor="label-prefix">Mismatched prefix</label>
    </div>
  `
})
export class DeferredCheckboxComponent {
  readonly showConditional = true;
  readonly conditional = false;
  readonly templateSelected = false;
  readonly options = [{ id: 'one', label: 'One', selected: true }];

  recordNativeEvent(_event: Event): void {}
}

@Component({
  selector: 'app-indirect-checkbox',
  // TODO(df-migration checkbox.indirect-component-imports): Component imports use an indirect value. Add the required checkbox components after verifying its shape.
  imports: INDIRECT_IMPORTS,
  template: `
    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox id="indirect-import">Indirect imports</df-checkbox>
</df-form-field>
  `
})
export class IndirectCheckboxComponent {}
