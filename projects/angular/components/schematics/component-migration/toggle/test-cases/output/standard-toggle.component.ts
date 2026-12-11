import { DfToggle } from '@design-factory/angular/toggle';
import { DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-standard-toggle',
  template: `
    <ng-template ref-dfToggle10 />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle1">ZIP format</df-label>
    <df-toggle #dfToggle1 formControlName="zipFormat" required />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle2">Archive</df-label>
    <df-toggle #dfToggle2 [formControl]="archiveControl" />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle3">{{ 'NOTIFICATIONS' | translate }}</df-label>
    <df-toggle #dfToggle3 name="notifications" [(ngModel)]="notifications" />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle4">Customer view</df-label>
    <df-toggle #dfToggle4 [checked]="customerView" [disabled]="readOnly" (checkedChange)="saveCustomerView($any($event.target).checked);" />

    <form class="form-sm">
      <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
      <df-label i18n=TogglePurpose [for]="dfToggle5">Compact display</df-label>
      <df-toggle #dfToggle5 [formField]="compactForm" size="sm" />
    </form>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle6">Availability</df-label>
    <df-toggle #dfToggle6 disabled [checked]="true" />

    <div [ngClass]="{ compact: compactLayout }">
      <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
      <df-label [for]="dfToggle7">Compact layout</df-label>
      <df-toggle #dfToggle7 class="me-3" [(ngModel)]="compactLayout" />
    </div>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <div [ngbTooltip]="tooltip" class="d-inline-block">
      <df-toggle #dfToggle8 [(ngModel)]="deployed" [disabled]="readOnly" (checkedChange)="confirm($event)" />
      <df-label [for]="dfToggle8" id="deployment-label">Deploy everywhere</df-label>
    </div>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <div filterOfficeToggle class="col-9">
      <div>
        <df-toggle #dfToggle9 name="deployedOfficeOnlyToggle" (checkedChange)="applyFilter()" />
        <df-label [for]="dfToggle9" class="pt-2">{{ deployed ? 'Deployed only' : 'All offices' }}</df-label>
        <span class="badge">Keep me</span>
      </div>
    </div>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <div>
      <df-toggle #dfToggle11 class="notification-toggle" [checked]="advanced" (checkedChange)="advanced = !advanced; saveAdvanced()" />
      <df-label [for]="dfToggle11" aria-label="Enable advanced notifications">
        Advanced notifications
      </df-label>
      <span class="badge">BETA</span>
      @if (advanced) {
        <button type="button" (click)="openAdvanced()">Open settings</button>
      }
    </div>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label [for]="dfToggle12">Dynamic name</df-label>
    <df-toggle #dfToggle12 [(ngModel)]="dynamicValue" name="toggle{{row}}{{column}}" />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-toggle #dfToggle13 [(ngModel)]="dynamicValue" name="unlabeled{{row}}" [disabled]="readOnly" />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <div id="role-toggle-container" class="form-check-inline">
      <df-toggle #dfToggle14 class="text-center" [checked]="dynamicValue" />
      <df-label [for]="dfToggle14" title="{{ tooltip }}" class="cursor-pointer">Role switch</df-label>
      <span>Preserved sibling</span>
    </div>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <!-- TODO(df-migration toggle.nested-label-pattern): [human] The nested label content was preserved automatically. Verify that the label and state are correct. -->
    <df-label [for]="dfToggle15" class="d-inline-block fw-normal"><span i18n="AggregatorLabel" class="sources-label">Aggregators only</span></df-label>
    <df-toggle #dfToggle15 analyticEvent="FilterAggOnly" formControlName="aggregatorOnly" />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-label i18n="RateLabel" [for]="dfToggle16" class="align-checkbox-label">
        Exclude On-Request Rate
      </df-label>
    <df-toggle #dfToggle16 class="col-sm-6" formControlName="excludeOnReq" name="excludeOnReq" />

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <!-- TODO(df-migration toggle.indeterminate-state): [human] DfToggle has no indeterminate state. Verify that removing the legacy mixed state is acceptable. -->
    <div class="form-sm" [ngClass]="{ 'm-0 ms-3': !aqcResponse }">
      @if (!aqcResponse) {
        <df-toggle #dfToggle17 class="service-offer-checkbox" placement="top auto" (checkedChange)="removeSeats()" [ngClass]="{ 'hover-na-cursor': disabled }" [checked]="allSelected" [disabled]="disabled" [ngbTooltip]="tooltip" size="sm" />
      }
      <button type="button">Remove seats</button>
    </div>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <df-toggle #dfToggle18 aria-label="Input label" [checked]="advanced" [ngbTooltip]="tooltip">{{ advanced ? 'Active' : 'Inactive' }}</df-toggle>

    <div [ngClass]="{ 'form-check': true, 'form-sm': !newUi }">
      @if (!newUi) {
        <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
        <!-- TODO(df-migration toggle.indeterminate-state): [human] DfToggle has no indeterminate state. Verify that removing the legacy mixed state is acceptable. -->
        <df-label i18n [for]="dfToggle19">Select all</df-label>
        <df-toggle #dfToggle19 class="mb-2" [checked]="allSelected" (checkedChange)="selectAll()" [size]="!newUi ? 'sm' : undefined" />
      }
    </div>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <div [ngClass]="{ 'form-check': !singleSelection }">
      @if (!singleSelection) {
        <df-toggle #dfToggle20 [checked]="advanced" (change)="selectOption($event)" />
        <df-label [for]="dfToggle20" (click)="$event.preventDefault()">
        Option {{ row }}
      </df-label>
      }
      @if (!(!singleSelection)) {
        <label
        [ngClass]="{ 'form-check-label': !singleSelection }"
        prefixFor="option-{{ row }}"
        (click)="$event.preventDefault()"
      >
        Option {{ row }}
      </label>
      }
      @if (advanced) {
        <span>Selected</span>
      }
    </div>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <!-- TODO(df-migration toggle.nested-label-pattern): [human] The nested label content was preserved automatically. Verify that the label and state are correct. -->
    <df-toggle #dfToggle21 formControlName="isProfileApplied" name="profileSwitch" aria-label="Profile switch"><span class="ps-3">{{ profileApplied ? 'Prefilled' : 'Not prefilled' }}</span></df-toggle>

    <!-- TODO(df-migration toggle.review): This toggle was migrated automatically. Verify its labeling, interaction, and appearance. -->
    <!-- TODO(df-migration toggle.indeterminate-state): [human] DfToggle has no indeterminate state. Verify that removing the legacy mixed state is acceptable. -->
    <div class="form-sm" [ngClass]="{ 'm-0 ms-3': !bulkResponse }">
      @if (!bulkResponse) {
        <df-toggle #dfToggle22 placement="top auto" (checkedChange)="clearBulk()" [ngClass]="{ 'hover-na-cursor': bulkDisabled }" [checked]="bulkAllSelected" [disabled]="bulkDisabled" [ngbTooltip]="bulkTooltip" size="sm" />
      }
      <button type="button">Clear bulk</button>
    </div>
  `,
  imports: [FormsModule, ReactiveFormsModule, DfToggle, DfLabel]
})
export class StandardToggleComponent {
  archiveControl = new FormControl(false);
  notifications = false;
  customerView = false;
  readOnly = false;
  compactForm = null;
  compactLayout = false;
  deployed = false;
  tooltip = 'Unavailable';
  advanced = false;
  dynamicValue = false;
  row = 1;
  column = 2;
  aqcResponse = false;
  allSelected = false;
  someSelected = false;
  disabled = false;
  newUi = false;
  singleSelection = false;
  profileApplied = false;
  bulkResponse = false;
  bulkAllSelected = false;
  bulkSomeSelected = false;
  bulkDisabled = false;
  bulkTooltip = 'Unavailable';

  saveCustomerView(_checked: boolean) {}
  confirm(_event: Event) {}
  applyFilter() {}
  saveAdvanced() {}
  openAdvanced() {}
  removeSeats() {}
  selectAll() {}
  selectOption(_event: Event) {}
  clearBulk() {}
}
