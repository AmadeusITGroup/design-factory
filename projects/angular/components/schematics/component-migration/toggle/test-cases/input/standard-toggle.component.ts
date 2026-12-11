import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-standard-toggle',
  template: `
    <ng-template ref-dfToggle10 />

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" id="zip-format" formControlName="zipFormat" required="false" />
      <label for="zip-format" class="form-check-label">ZIP format</label>
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" id="archive" [formControl]="archiveControl" />
      <label for="archive" class="form-check-label">Archive</label>
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" id="notifications" name="notifications" [(ngModel)]="notifications" />
      <label for="notifications" class="form-check-label">{{ 'NOTIFICATIONS' | translate }}</label>
    </div>

    <div class="form-check form-switch">
      <input
        class="form-check-input"
        type="checkbox"
        id="customer-view"
        [checked]="customerView"
        [disabled]="readOnly"
        (change)="saveCustomerView($any($event.target).checked);"
      />
      <label for="customer-view" class="form-check-label">Customer view</label>
    </div>

    <form class="form-sm">
      <div class="form-check form-switch">
        <input class="form-check-input" type="checkbox" id="i18n" [formField]="compactForm" />
        <label for="i18n" class="form-check-label" i18n=TogglePurpose>Compact display</label>
      </div>
    </form>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" disabled="false" checked="false" />
      <label class="form-check-label">Availability</label>
    </div>

    <div [ngClass]="{ compact: compactLayout }">
      <div class="form-check form-switch me-3">
        <input class="form-check-input" type="checkbox" [(ngModel)]="compactLayout" />
        <label class="form-check-label">Compact layout</label>
      </div>
    </div>

    <div [ngbTooltip]="tooltip" class="form-check d-inline-block form-switch">
      <input
        class="form-check-input"
        type="checkbox"
        [(ngModel)]="deployed"
        [disabled]="readOnly"
        (change)="confirm($event)"
        value=""
      />
      <label class="form-check-label" id="deployment-label">Deploy everywhere</label>
    </div>

    <div filterOfficeToggle class="form-check form-switch col-9">
      <div class="df-form-switch-container">
        <input
          class="form-check-input"
          name="deployedOfficeOnlyToggle"
          type="checkbox"
          (change)="applyFilter()"
        />
        <label class="form-check-label pt-2">{{ deployed ? 'Deployed only' : 'All offices' }}</label>
        <span class="badge">Keep me</span>
      </div>
    </div>

    <div class="form-check form-switch">
      <input
        class="form-check-input df-form-switch-name notification-toggle"
        [checked]="advanced"
        (change)="advanced = !advanced; saveAdvanced()"
        type="checkbox"
      />
      <label class="form-check-label" aria-label="Enable advanced notifications">
        Advanced notifications
      </label>
      <span class="badge">BETA</span>
      @if (advanced) {
        <button type="button" (click)="openAdvanced()">Open settings</button>
      }
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" [(ngModel)]="dynamicValue" name="toggle{{row}}{{column}}" />
      <label class="form-check-label" for="toggle{{row}}{{column}}">Dynamic name</label>
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" [(ngModel)]="dynamicValue" name="unlabeled{{row}}" [disabled]="readOnly" />
    </div>

    <div id="role-toggle-container" class="form-check form-switch form-check-inline">
      <input class="form-check-input text-center" type="checkbox" role="switch" [checked]="dynamicValue" />
      <label class="form-check-label cursor-pointer" title="{{ tooltip }}">Role switch</label>
      <span>Preserved sibling</span>
    </div>

    <div class="form-check form-switch">
      <label prefixFor="aggregators" class="form-check-label df-form-switch-name d-inline-block fw-normal">
        <div class="df-form-switch-container">
          <input
            prefixId="aggregators"
            class="form-check-input df-toggle-primary"
            type="checkbox"
            analyticEvent="FilterAggOnly"
            formControlName="aggregatorOnly"
          />
          <span i18n="AggregatorLabel" class="sources-label">Aggregators only</span>
        </div>
      </label>
    </div>

    <div class="col-sm-6 form-check form-switch">
      <input formControlName="excludeOnReq" id="onRequest" name="excludeOnReq" type="checkbox" value="false" />
      <label class="form-check-label align-checkbox-label" i18n="RateLabel" for="onRequest">
        Exclude On-Request Rate
      </label>
    </div>

    <div class="form-check form-sm" [ngClass]="{ 'm-0 ms-3': !aqcResponse }">
      @if (!aqcResponse) {
        <span class="form-sm">
          <input
            type="checkbox"
            class="form-check-input service-offer-checkbox"
            placement="top auto"
            (click)="removeSeats()"
            [ngClass]="{ 'hover-na-cursor': disabled }"
            [checked]="allSelected"
            [indeterminate]="someSelected && !allSelected"
            [disabled]="disabled"
            [ngbTooltip]="tooltip"
          />
        </span>
      }
      <button type="button">Remove seats</button>
    </div>

    <div class="form-check form-switch">
      <label class="form-check-label">
        <div class="df-form-switch-container" aria-label="Container label" [ngbTooltip]="tooltip">
          <input class="form-check-input" type="checkbox" aria-label="Input label" [checked]="advanced" />
        </div>
      </label>
      <span class="form-check-label">{{ advanced ? 'Active' : 'Inactive' }}</span>
    </div>

    <div [ngClass]="{ 'form-check': true, 'form-sm': !newUi }">
      @if (!newUi) {
        <div class="mb-2">
          <input
            class="form-check-input"
            type="checkbox"
            prefixId="select-all"
            [checked]="allSelected"
            [indeterminate]="someSelected"
            (change)="selectAll()"
          />
          <label i18n class="form-check-label" prefixFor="select-all">Select all</label>
        </div>
      }
    </div>

    <div [ngClass]="{ 'form-check': !singleSelection }">
      @if (!singleSelection) {
        <input
          class="form-check-input"
          prefixId="option-{{ row }}"
          name="option-{{ row }}"
          type="checkbox"
          [checked]="advanced"
          (change)="selectOption($event)"
        />
      }
      <label
        [ngClass]="{ 'form-check-label': !singleSelection }"
        prefixFor="option-{{ row }}"
        (click)="$event.preventDefault()"
      >
        Option {{ row }}
      </label>
      @if (advanced) {
        <span>Selected</span>
      }
    </div>

    <div class="form-check form-switch">
      <label class="df-form-switch-name" for="profileSwitch">
        <div class="df-form-switch-container">
          <input
            class="form-check-input"
            formControlName="isProfileApplied"
            name="profileSwitch"
            type="checkbox"
            aria-label="Profile switch"
            id="profileSwitch"
          />
          <span class="ps-3">{{ profileApplied ? 'Prefilled' : 'Not prefilled' }}</span>
        </div>
      </label>
    </div>

    <div class="form-check form-sm" [ngClass]="{ 'm-0 ms-3': !bulkResponse }">
      @if (!bulkResponse) {
        <span class="form-sm">
          <input
            type="checkbox"
            class="form-check-input"
            placement="top auto"
            (click)="clearBulk()"
            [ngClass]="{ 'hover-na-cursor': bulkDisabled }"
            [checked]="bulkAllSelected"
            [indeterminate]="bulkSomeSelected && !bulkAllSelected"
            [disabled]="bulkDisabled"
            [ngbTooltip]="bulkTooltip"
          />
        </span>
      }
      <button type="button">Clear bulk</button>
    </div>
  `,
  imports: [FormsModule, ReactiveFormsModule]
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
