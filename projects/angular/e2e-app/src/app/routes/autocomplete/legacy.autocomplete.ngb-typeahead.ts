import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTypeahead } from '@ng-bootstrap/ng-bootstrap/typeahead';
import { debounceTime, distinctUntilChanged, map, type Observable } from 'rxjs';

const AIRPORTS = ['ATL - Atlanta GA, US', 'SEA - Seattle WA, US', 'ATH - Athens, GR'];

@Component({
  imports: [FormsModule, NgbTypeahead],
  template: `
    <div class="p-3">
      <label for="airport" class="form-label">Search for an airport ('Atlanta' for example):</label>
      <input id="airport" class="form-control" [(ngModel)]="value" [ngbTypeahead]="search" />
    </div>
  `
})
export class LegacyAutocompleteNgbTypeahead {
  readonly value = signal('');
  readonly search = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map((term) =>
        term.length < 2 ? [] : AIRPORTS.filter((airport) => airport.toLowerCase().includes(term.toLowerCase()))
      )
    );
}
