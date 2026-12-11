import { Component } from '@angular/core';

@Component({
  imports: [],
  template: `
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="registered-terms" name="registeredTerms" [(ngModel)]="registeredTerms" />
      <label class="form-check-label" for="registered-terms">Registered terms</label>
    </div>

    <div class="form-check">
      <input
        class="form-check-input"
        type="checkbox"
        id="standalone-terms"
        [ngModel]="standaloneTerms"
        [ngModelOptions]="{ standalone: true }"
      />
      <label class="form-check-label" for="standalone-terms">Standalone terms</label>
    </div>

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

    <div class="form-check">
      <input class="form-check-input" type="checkbox" [attr.id]="attributeId" />
      <label class="form-check-label" [attr.for]="attributeId">Attribute ID</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="select-all" [indeterminate]="hasSelection" [checked]="allSelected" />
      <label class="form-check-label" for="select-all">Select all offices</label>
    </div>

    <div class="form-check" [ngClass]="{ 'mb-0': compact }">
      <input class="form-check-input" type="checkbox" id="dynamic-layout" />
      <label class="form-check-label" for="dynamic-layout">Dynamic layout</label>
    </div>

    <!-- TODO(df-migration checkbox.unsupported-structure): [human] Legacy checkbox markup was not migrated because its structure or bindings require review. -->
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="resolved-todo" />
      <label class="form-check-label" for="resolved-todo">Resolved TODO</label>
    </div>

    <div class="form-check with-tooltip">
      <input class="form-check-input" type="checkbox" id="tooltip-terms" [checked]="tooltipTerms" />
      <label class="form-check-label" for="tooltip-terms">Terms with info</label>
      <span class="fa fa-info-circle ms-1" [title]="tooltipHint"></span>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="interactive-sibling" [checked]="interactiveTerms" />
      <label class="form-check-label" for="interactive-sibling">Terms with action</label>
      <button type="button" (click)="openTerms()">Details</button>
    </div>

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
