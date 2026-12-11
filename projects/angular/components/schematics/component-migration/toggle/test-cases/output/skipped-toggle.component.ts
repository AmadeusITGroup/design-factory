import { DfToggle } from '@design-factory/angular/toggle';
import { DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-toggle',
  template: `
    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle1">{{ simpleView ? 'Simple' : 'Advanced' }}</df-label>
    <df-toggle #dfToggle1 class="right me-3" [(ngModel)]="simpleView" />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle2"></df-label>
    <df-toggle #dfToggle2 [checked]="steps !== null" (click)="toggleActivation($event)" [disabled]="readOnly" />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle3" class="d-inline-block">Customer view</df-label>
    <df-toggle #dfToggle3 [checked]="customerView" (checkedChange)="toggleCustomerView($any($event.target).checked)" size="sm">Off</df-toggle>

    <!-- TODO(df-migration toggle.unsupported-structure): [human] Legacy toggle structure was not migrated. Rebuild it with DfLabel and DfToggle using .df-migration/toggle/guide.md. -->
    <div class="form-check form-switch" *ngIf="visible">
      <label class="form-check-label df-form-switch-name"
        >Conditional
        <div class="df-form-switch-container">
          <input class="form-check-input" type="checkbox" checked />
          <span class="form-check-label">On</span>
        </div>
      </label>
    </div>

    <!-- TODO(df-migration toggle.unsupported-structure): [human] Legacy toggle structure was not migrated. Rebuild it with DfLabel and DfToggle using .df-migration/toggle/guide.md. -->
    <div class="form-check form-switch" *ngFor="let item of items">
      <label class="form-check-label df-form-switch-name"
        >Repeated
        <div class="df-form-switch-container">
          <input class="form-check-input" type="checkbox" checked />
          <span class="form-check-label">On</span>
        </div>
      </label>
    </div>

    <div class="form-check form-switch {{ extraClass }}"></div>
    <div class="form-check" [class.form-switch]="visible"></div>
    <div class="form-check" [ngClass]="{ 'form-switch': visible }"></div>
    <div class="form-check {{ toggleClass }}"></div>
    <div class="form-check" [ngClass]="toggleClasses"></div>

    <div class="form-check" [class.selected]="visible">
      <input class="form-check-input" type="checkbox" />
    </div>

    <form [ngClass]="{ 'form-lg': large }">
      <!-- TODO(df-migration toggle.unsupported-structure): [human] Legacy toggle structure was not migrated. Rebuild it with DfLabel and DfToggle using .df-migration/toggle/guide.md. -->
      <div class="form-check form-switch">
        <label class="form-check-label df-form-switch-name"
          >Dynamic size
          <div class="df-form-switch-container">
            <input class="form-check-input" type="checkbox" checked />
            <span class="form-check-label">On</span>
          </div>
        </label>
      </div>
    </form>

    <div [class.form-sm]="small">
      <!-- TODO(df-migration toggle.unsupported-structure): [human] Legacy toggle structure was not migrated. Rebuild it with DfLabel and DfToggle using .df-migration/toggle/guide.md. -->
      <div class="form-check form-switch">
        <label class="form-check-label df-form-switch-name"
          >Dynamic small
          <div class="df-form-switch-container">
            <input class="form-check-input" type="checkbox" checked />
            <span class="form-check-label">On</span>
          </div>
        </label>
      </div>
    </div>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle4">On</df-label>
    <df-toggle #dfToggle4 />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle5">{{ visible | yesNo }}</df-label>
    <df-toggle #dfToggle5 />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle6">Invalid property</df-label>
    <df-toggle #dfToggle6 (checkedChange)="toggleCheckedValue($any($event.target).checkedValue)" />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle7">Invalid assignment</df-label>
    <df-toggle #dfToggle7 (checkedChange)="$any($event.target).checked = true" />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle8">Invalid compound assignment</df-label>
    <df-toggle #dfToggle8 (checkedChange)="toggleActivation($any($event.target).checked += 1)" />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle9"><strong>{{ label | translate | uppercase }}</strong></df-label>
    <df-toggle #dfToggle9 />

    <!-- TODO(df-migration toggle.unsupported-structure): [human] Legacy toggle structure was not migrated. Rebuild it with DfLabel and DfToggle using .df-migration/toggle/guide.md. -->
    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" name="native-toggle" required />
      <label class="form-check-label">Native form behavior</label>
    </div>

    <!-- TODO(df-migration toggle.unsupported-structure): [human] Legacy toggle structure was not migrated. Rebuild it with DfLabel and DfToggle using .df-migration/toggle/guide.md. -->
    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" role="checkbox" />
      <label class="form-check-label">Explicit checkbox role</label>
    </div>

    <!-- TODO(df-migration toggle.unsupported-structure): [human] Legacy toggle structure was not migrated. Rebuild it with DfLabel and DfToggle using .df-migration/toggle/guide.md. -->
    <div class="form-check form-switch">
      <input type="checkbox" id="source-toggle" />
      <label class="form-check-label" for="different-toggle">Mismatched label</label>
    </div>

    <div>
      <input class="form-check-input" type="checkbox" id="ordinary-checkbox" />
      <label class="form-check-label" for="ordinary-checkbox">Ordinary checkbox</label>
    </div>
  `,
  imports: [DfToggle, DfLabel]
})
export class SkippedToggleComponent {
  simpleView = false;
  hookName = 'hook';
  steps = [];
  readOnly = false;
  customerView = false;
  visible = true;
  extraClass = 'right';
  items = [1];
  toggleClass = 'form-switch';
  toggleClasses = ['form-switch'];
  large = true;
  small = true;
  label = 'Purpose';

  toggleActivation(_event: MouseEvent) {}
  toggleCheckedValue(_checked: boolean) {}
  toggleCustomerView(_checked: boolean) {}
}
