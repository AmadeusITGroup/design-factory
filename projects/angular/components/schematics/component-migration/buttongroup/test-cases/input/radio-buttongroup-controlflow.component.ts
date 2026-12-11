import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-radio-buttongroup-controlflow',
  template: `
    <div class="btn-group" role="radiogroup" aria-label="Seat class">
      @for (option of seatOptions; track option.id) {
        <input class="btn-check" type="radio" [id]="option.id" formControlName="seatClass" [value]="option.id" />
        <label class="btn btn-outline-primary" [for]="option.id">{{ option.label }}</label>
      }
    </div>

    <div class="btn-group" aria-label="Trip type">
      <input class="btn-check" type="radio" id="trip-oneway" [(ngModel)]="tripType" value="oneway" />
      <label class="btn btn-primary" for="trip-oneway">One-way</label>

      @if (roundTripEnabled) {
        <input class="btn-check" type="radio" id="trip-roundtrip" [(ngModel)]="tripType" value="roundtrip" />
        <label class="btn btn-primary" for="trip-roundtrip">Round-trip</label>
      }
    </div>

    <div class="btn-group" aria-label="Sort order">
      <ng-container>
        <input class="btn-check" type="radio" id="sort-asc" [(ngModel)]="sortOrder" value="asc" />
        <label class="btn btn-outline-primary" for="sort-asc">Ascending</label>
      </ng-container>
      <input class="btn-check" type="radio" id="sort-desc" [(ngModel)]="sortOrder" value="desc" />
      <label class="btn btn-outline-primary" for="sort-desc">Descending</label>
    </div>

    <div class="btn-group" aria-label="Empty fallback">
      @for (option of dynamicOptions; track option.id) {
        <input class="btn-check" type="radio" [id]="option.id" [(ngModel)]="dynamicChoice" [value]="option.id" />
        <label class="btn btn-outline-primary" [for]="option.id">{{ option.label }}</label>
      } @empty {
        <span>No options available</span>
      }
    </div>
  `,
  imports: [FormsModule, ReactiveFormsModule]
})
export class RadioButtongroupControlflowComponent {
  seatOptions = [
    { id: 'economy', label: 'Economy' },
    { id: 'business', label: 'Business' }
  ];
  tripType = 'oneway';
  roundTripEnabled = true;
  sortOrder = 'asc';
  dynamicOptions: Array<{ id: string; label: string }> = [];
  dynamicChoice = '';
}
