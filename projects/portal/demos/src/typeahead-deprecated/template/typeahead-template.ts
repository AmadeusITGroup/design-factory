import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbHighlight, NgbTypeahead } from '@ng-bootstrap/ng-bootstrap/typeahead';
import { Observable } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { AIRPORT_DATA, AirportData } from './typeahead-template-data';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfInput } from '@design-factory/angular/input';
import { DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-typeahead-deprecated-template',
  templateUrl: './typeahead-template.html',
  styles: [
    `
      .df-input {
        width: 300px;
      }
    `
  ],
  imports: [NgbTypeahead, NgbHighlight, FormsModule, JsonPipe, DfSeparator, DfInput, DfLabel]
})
export class DfdTypeaheadDeprecatedTemplate {
  readonly model = signal<AirportData | undefined>(undefined);

  readonly search = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      map((term) =>
        term === '' ? [] : AIRPORT_DATA.filter((airport) => this.isMatchingSearch(airport, term)).slice(0, 10)
      )
    );

  readonly isMatchingSearch = (airport: AirportData, term: string): boolean => {
    const lowerCaseTerm = term.toLowerCase();

    return (
      (airport.airportName?.toLowerCase().includes(lowerCaseTerm) ?? false) ||
      airport.cityName.toLowerCase().includes(lowerCaseTerm) ||
      airport.iataCode.toLowerCase().includes(lowerCaseTerm)
    );
  };

  readonly formatter = (x: AirportData) => (x.airportName ? x.airportName : x.cityName);
}
