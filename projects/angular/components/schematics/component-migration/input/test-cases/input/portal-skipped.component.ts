import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgbDatepickerModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-portal-skipped',
  imports: [FormField, FormsModule, NgSelectModule, NgbDatepickerModule],
  template: `
    <div class="mb-5">
      <label for="portal-plaintext" class="form-label">Readonly plaintext</label>
      <input class="form-control" class="form-control-plaintext" id="portal-plaintext" type="text"
        value="Plain text example" readonly />
    </div>
    <div class="mb-5 row">
      <label for="portal-plaintext-inline" class="col-sm-3 col-form-label">Readonly plaintext inline</label>
      <div class="col-sm-9">
        <input type="text" readonly class="form-control-plaintext" id="portal-plaintext-inline" value="Plain text example" />
      </div>
    </div>

    <label for="portal-search" class="form-label">Search input with clearance</label>
    <div class="input-group mb-5">
      <input type="search" id="portal-search" [formField]="searchForm"
        class="form-control df-input-withicon" #searchInput />
      <div class="input-group-append" [class.df-is-empty]="query() === ''">
        <button class="input-group-text fa-light fa-times"
          (click)="query.set(''); searchInput.focus(); $event.preventDefault()">
          <span class="visually-hidden">Clear text</span>
        </button>
      </div>
    </div>

    <div class="input-group">
      <input type="text" class="form-control" ngbDatepicker #datePicker="ngbDatepicker" />
      <button class="input-group-text fa-light fa-calendar" (click)="datePicker.toggle()" type="button">
        <span class="visually-hidden">Toggle datepicker</span>
      </button>
    </div>

    <div class="input-group">
      <input type="text" class="form-control w-50" placeholder="Type an input" />
      <ng-select class="form-control df-selectno-arrow w-50" [items]="airports" [(ngModel)]="airport" name="airport" />
    </div>
    <div class="mb-5">
      <label for="portal-badges" class="form-label">Label</label>
      <ng-select class="df-selectno-arrow form-control" labelForId="portal-badges"
        [items]="airports" [addTag]="true" [multiple]="true" [isOpen]="false" />
    </div>

    <div class="mb-5">
      <label for="portal-invalid" class="form-label">City</label>
      <input type="text" class="form-control is-invalid" id="portal-invalid" placeholder="City"
        aria-describedby="portal-invalid-error" aria-invalid="true" required />
      <div id="portal-invalid-error" class="invalid-feedback">Please provide a valid city.</div>
    </div>
    <input type="number" class="form-control" placeholder="Age" />
    <textarea class="form-control" aria-label="Comments"></textarea>
    <label for="portal-file"><input type="file" id="portal-file" class="d-none" (change)="record($event)" /></label>
    <input type="checkbox" class="form-check-input" id="portal-check" />
    <label class="form-check-label" for="portal-check">Checkbox</label>
  `
})
export class PortalSkippedComponent {
  readonly query = signal('');
  readonly searchForm = form(this.query);
  airports = ['AAA', 'BBB'];
  airport = '';
  record(_event: Event) {}
}
