import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfFormField } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';

@Component({
  imports: [DfCheckbox, DfFormField],
  template: `
    <!-- TODO(df-migration checkbox.unsupported-structure): [human] Legacy checkbox markup was not migrated because its structure or bindings require review. -->
    <!-- TODO(df-migration checkbox.unsupported-reason): Not migrated because: named ngModel registers a control into an enclosing template-driven NgForm via its "name" — dropping the name would detach it from form.value/reset/validation. Migrate to [checked] only after confirming there is no enclosing <form>/ngForm, otherwise move the control to Reactive or Signal Forms. -->
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="registered-terms" name="registeredTerms" [(ngModel)]="registeredTerms" />
      <label class="form-check-label" for="registered-terms">Registered terms</label>
    </div>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox id="standalone-terms" [checked]="standaloneTerms">Standalone terms</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.unsupported-structure): [human] Legacy checkbox markup was not migrated because its structure or bindings require review. -->
    <!-- TODO(df-migration checkbox.unsupported-reason): Not migrated because: unsupported binding "[ngModelOptions]"; ngModel binding is not isolated (has formControlName, formControl, formField, or an ngModelOptions other than { standalone: true }). -->
    <div class="form-check">
      <input
        class="form-check-input"
        type="checkbox"
        id="update-on-terms"
        [ngModel]="updateOnTerms"
        [ngModelOptions]="{ updateOn: 'blur' }"
      />
      <label class="form-check-label" for="update-on-terms">Update-on-blur terms</label>
    </div>

    <!-- TODO(df-migration checkbox.unsupported-structure): [human] Legacy checkbox markup was not migrated because its structure or bindings require review. -->
    <!-- TODO(df-migration checkbox.unsupported-reason): Not migrated because: competing form-control and checked/ngModel state bindings. -->
    <div class="form-check">
      <input
        class="form-check-input"
        type="checkbox"
        id="reactive-state-conflict"
        [checked]="reactiveChecked"
        [formControlName]="payment"
        (change)="onPaymentTypeCheckedChange()"
      />
      <label class="form-check-label" for="reactive-state-conflict">Reactive state conflict</label>
    </div>

    <!-- TODO(df-migration checkbox.unsupported-structure): [human] Legacy checkbox markup was not migrated because its structure or bindings require review. -->
    <!-- TODO(df-migration checkbox.unsupported-reason): Not migrated because: id is bound via [attr.id]; use a plain id or [id]. -->
    <div class="form-check">
      <input class="form-check-input" type="checkbox" [attr.id]="attributeId" />
      <label class="form-check-label" [attr.for]="attributeId">Attribute ID</label>
    </div>

    <!-- TODO(df-migration checkbox.select-all): [human] Convert select-all state to df-checkbox-group and df-checkbox-group-parent after reviewing child ownership and validation. -->
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="select-all" [indeterminate]="hasSelection" [checked]="allSelected" />
      <label class="form-check-label" for="select-all">Select all offices</label>
    </div>

    <!-- TODO(df-migration checkbox.dynamic-class): [human] Dynamic legacy checkbox classes were not migrated. Review their target component and state mapping. -->
    <div class="form-check" [ngClass]="{ 'mb-0': compact }">
      <input class="form-check-input" type="checkbox" id="dynamic-layout" />
      <label class="form-check-label" for="dynamic-layout">Dynamic layout</label>
    </div>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field>
  <df-checkbox id="resolved-todo">Resolved TODO</df-checkbox>
</df-form-field>

    <!-- TODO(df-migration checkbox.review): This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name. -->
    <df-form-field class="with-tooltip">
  <df-checkbox id="tooltip-terms" [checked]="tooltipTerms">Terms with info</df-checkbox>
  <span class="fa fa-info-circle ms-1" [title]="tooltipHint"></span>
</df-form-field>

    <!-- TODO(df-migration checkbox.unsupported-structure): [human] Legacy checkbox markup was not migrated because its structure or bindings require review. -->
    <!-- TODO(df-migration checkbox.unsupported-reason): Not migrated because: expected exactly one input.form-check-input[type=checkbox] and one matching <label>. -->
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="interactive-sibling" [checked]="interactiveTerms" />
      <label class="form-check-label" for="interactive-sibling">Terms with action</label>
      <button type="button" (click)="openTerms()">Details</button>
    </div>

    <!-- TODO(df-migration checkbox.unsupported-structure): [human] Legacy checkbox markup was not migrated because its structure or bindings require review. -->
    <!-- TODO(df-migration checkbox.unsupported-reason): Not migrated because: unsupported event "(click)" (native events such as (click) must be reviewed by a human). -->
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="archive" value="archive" (click)="archiveSelection()" />
      <label class="form-check-label" for="archive">Archive selection</label>
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" id="dark-mode" [checked]="darkMode" />
      <label class="form-check-label" for="dark-mode">Dark mode</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="radio" id="daily" name="frequency" />
      <label class="form-check-label" for="daily">Daily</label>
    </div>
  `
})
export class SkippedCheckboxComponent {
  registeredTerms = false;
  readonly standaloneTerms = false;
  readonly updateOnTerms = false;
  readonly tooltipTerms = false;
  readonly interactiveTerms = false;
  readonly tooltipHint = 'Info';
  readonly reactiveChecked = false;
  readonly payment = 'payment';
  readonly attributeId = 'attribute-id';
  readonly hasSelection = false;
  readonly allSelected = false;
  readonly compact = false;
}
