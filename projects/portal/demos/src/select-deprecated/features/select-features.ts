import { DfLabel } from '@design-factory/angular/form-field';
import { Component, computed, signal } from '@angular/core';
import {
  DfManageBadgeEventsDirective,
  DfManageNavSelectDirective,
  DfOptionHighlightDirective
} from '@design-factory/design-factory/select';
import { DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';
import { FormsModule } from '@angular/forms';
import { Person, AirportData, Seat, SELECT_PEOPLE_DATA, SELECT_AIRPORT_DATA } from './select-features-data';
let seatId = 3;

@Component({
  selector: 'df-demo-select-deprecated-features',
  templateUrl: './select-features.html',
  imports: [
    DfManageNavSelectDirective,
    DfManageBadgeEventsDirective,
    DfOptionHighlightDirective,
    NgSelectModule,
    FormsModule,
    DfTooltipTruncateDirective,
    NgbTooltip,
    DfLabel
  ]
})
export class DfdSelectDeprecatedFeatures {
  // With badges and title
  readonly people = signal<Person[]>(SELECT_PEOPLE_DATA);
  readonly selectedPersonId = signal<string[]>([SELECT_PEOPLE_DATA[3].id]);
  readonly selectedPersonId2 = signal<string[]>([SELECT_PEOPLE_DATA[1].id]);
  readonly selectedPersonIdTitle = signal<string[]>([]);

  // With badges grouping and template
  readonly airportsData = signal<AirportData[]>(SELECT_AIRPORT_DATA);
  readonly airportsCityData = signal<AirportData[]>([
    {
      isCity: true,
      airportName: 'Paris, France - All Airports',
      cityName: 'Paris',
      iataCode: 'PAR',
      country: 'France'
    }
  ]);
  readonly selectedAirport = signal<string[]>([SELECT_AIRPORT_DATA[1].iataCode]); // for grouping
  readonly selectedAirportTemplate = signal<string[]>([SELECT_AIRPORT_DATA[1].iataCode]); // for templates

  // Create new option functionality
  readonly searchTerm = signal<string>('');
  readonly people3Loading = signal<boolean>(false);
  readonly selectedPeople = signal<Seat[]>([]);
  readonly people3 = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const selected = this.selectedPeople();

    let items: Seat[] = [
      { id: '1', name: 'ADT' },
      { id: '2', name: 'LNN' },
      { id: '3', name: 'CHD' }
    ];

    // Filter out already selected items
    items = items.filter((item) => !selected.some((s) => s.id === item.id));

    // Add selected items back to the list
    items = items.concat(selected);

    // Filter by search term if provided
    if (term) {
      items = items.filter((x) => x.name.toLowerCase().includes(term));
    }

    return items;
  });

  // With badges grouping
  groupValueFn = (groupName: string) => this.airportsCityData().filter((item) => item.cityName === groupName)[0];

  /**
   * Calculate the indeterminate state.
   * @param items list of items
   */
  isIndeterminate(items: {
    selected: any;
    children: { length: any; filter: (arg0: (x: any) => any) => { (): any; new (): any; length: any } };
  }) {
    if (items.selected) {
      return false;
    }
    if (items.children) {
      const childrenCount = items.children.length;
      const selectedCount = items.children.filter((x) => x.selected).length;
      return selectedCount > 0 && childrenCount > selectedCount;
    }
    return false;
  }

  // Create new option functionality
  /**
   * Handle typeahead search input
   */
  onSearch(term: string) {
    this.people3Loading.set(true);
    // Simulate async operation with setTimeout
    setTimeout(() => {
      this.searchTerm.set(term);
      this.people3Loading.set(false);
    }, 200);
  }

  /**
   * Refresh the list by clearing search term
   */
  refreshList() {
    this.searchTerm.set('');
  }

  /**
   * Add tag promise.
   */
  addTagPromise = (name: string) => {
    return new Promise((resolve) => {
      this.people3Loading.set(true);
      setTimeout(() => {
        resolve({ id: (++seatId).toString(), name });
        this.people3Loading.set(false);
      }, 1000);
    });
  };
}
