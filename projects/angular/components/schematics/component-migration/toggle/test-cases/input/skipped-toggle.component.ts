import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-toggle',
  template: `
    <div class="form-check form-switch right me-3">
      <input class="form-check-input" type="checkbox" id="configuration-view" [(ngModel)]="simpleView" />
      <label for="configuration-view" class="form-check-label">{{ simpleView ? 'Simple' : 'Advanced' }}</label>
    </div>

    <div class="form-check form-switch">
      <input
        class="form-check-input"
        type="checkbox"
        id="{{ hookName }}-Switch"
        [checked]="steps !== null"
        (click)="toggleActivation($event)"
        [disabled]="readOnly"
      />
      <label class="form-check-label" for="{{ hookName }}-Switch"></label>
    </div>

    <div class="form-check form-switch form-switch-sm">
      <label class="form-check-label df-form-switch-name d-inline-block" prefixFor="customer-view">
        Customer view
        <div class="flex flex-nowrap df-form-switch-container">
          <input
            class="form-check-input"
            [checked]="customerView"
            (change)="toggleCustomerView($any($event.target).checked)"
            prefixId="customer-view"
            type="checkbox"
          />
          <span class="form-check-label">Off</span>
        </div>
      </label>
    </div>

    <div class="form-check form-switch" *ngIf="visible">
      <label class="form-check-label df-form-switch-name"
        >Conditional
        <div class="df-form-switch-container">
          <input class="form-check-input" type="checkbox" checked />
          <span class="form-check-label">On</span>
        </div>
      </label>
    </div>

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

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" />
      <label class="form-check-label">On</label>
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" />
      <label class="form-check-label">{{ visible | yesNo }}</label>
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" (change)="toggleCheckedValue($any($event.target).checkedValue)" />
      <label class="form-check-label">Invalid property</label>
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" (change)="$any($event.target).checked = true" />
      <label class="form-check-label">Invalid assignment</label>
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" (change)="toggleActivation($any($event.target).checked += 1)" />
      <label class="form-check-label">Invalid compound assignment</label>
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" />
      <label class="form-check-label"><strong>{{ label | translate | uppercase }}</strong></label>
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" name="native-toggle" required />
      <label class="form-check-label">Native form behavior</label>
    </div>

    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" role="checkbox" />
      <label class="form-check-label">Explicit checkbox role</label>
    </div>

    <div class="form-check form-switch">
      <input type="checkbox" id="source-toggle" />
      <label class="form-check-label" for="different-toggle">Mismatched label</label>
    </div>

    <div>
      <input class="form-check-input" type="checkbox" id="ordinary-checkbox" />
      <label class="form-check-label" for="ordinary-checkbox">Ordinary checkbox</label>
    </div>
  `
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
