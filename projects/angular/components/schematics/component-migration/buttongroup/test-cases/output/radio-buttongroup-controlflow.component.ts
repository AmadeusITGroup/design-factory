import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-radio-buttongroup-controlflow',
  template: `
    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-radio-button-group aria-label="Seat class" formControlName="seatClass" appearance="outline">
      @for (option of seatOptions; track option.id) {
        <df-radio-button [value]="option.id" [id]="option.id">{{ option.label }}</df-radio-button>
      }
    </df-radio-button-group>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-radio-button-group aria-label="Trip type" [(ngModel)]="tripType">
      <df-radio-button value="oneway" id="trip-oneway">One-way</df-radio-button>

      @if (roundTripEnabled) {
        <df-radio-button value="roundtrip" id="trip-roundtrip">Round-trip</df-radio-button>
      }
    </df-radio-button-group>

    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-radio-button-group aria-label="Sort order" [(ngModel)]="sortOrder" appearance="outline">
      <ng-container>
        <df-radio-button value="asc" id="sort-asc">Ascending</df-radio-button>
      </ng-container>
      <df-radio-button value="desc" id="sort-desc">Descending</df-radio-button>
    </df-radio-button-group>

    <!-- TODO(df-migration buttongroup.selection-pattern): [human] Checkbox button groups and unrecognized radio button group structures are not migrated by the current button group schematic. -->
    <div class="btn-group" aria-label="Empty fallback">
      @for (option of dynamicOptions; track option.id) {
        <input class="btn-check" type="radio" [id]="option.id" [(ngModel)]="dynamicChoice" [value]="option.id" />
        <label class="btn btn-outline-primary" [for]="option.id">{{ option.label }}</label>
      } @empty {
        <span>No options available</span>
      }
    </div>
  `,
  imports: [FormsModule, ReactiveFormsModule, DfRadioButton, DfRadioButtonGroup]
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
