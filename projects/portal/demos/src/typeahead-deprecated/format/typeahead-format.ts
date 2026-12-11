import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbTypeahead } from '@ng-bootstrap/ng-bootstrap/typeahead';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfInput } from '@design-factory/angular/input';
import { DfLabel } from '@design-factory/angular/form-field';

const STATES = [
  'Alabama',
  'Alaska',
  'American Samoa',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'District Of Columbia',
  'Federated States Of Micronesia',
  'Florida',
  'Georgia',
  'Guam',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Marshall Islands',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Northern Mariana Islands',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Palau',
  'Pennsylvania',
  'Puerto Rico',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virgin Islands',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming'
];

@Component({
  selector: 'df-demo-typeahead-deprecated-format',
  templateUrl: './typeahead-format.html',
  styles: [
    `
      .df-input {
        width: 300px;
      }
    `
  ],
  imports: [NgbTypeahead, FormsModule, DfSeparator, DfInput, DfLabel]
})
export class DfdTypeaheadDeprecatedFormat {
  readonly model = signal('');

  readonly formatter = (result: string) => result.toUpperCase();

  readonly search = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map((term) =>
        term === '' ? [] : STATES.filter((v) => v.toLowerCase().includes(term.toLowerCase())).slice(0, 10)
      )
    );
}
