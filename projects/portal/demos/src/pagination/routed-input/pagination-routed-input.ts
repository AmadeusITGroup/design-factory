import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { DfPaginationRoutedInput } from '@design-factory/angular/pagination';

const DATA = Array.from({ length: 500 }, (_, i) => `Item ${i + 1}`);
const PAGE_SIZE = 6;

const countries = new Intl.DisplayNames(['en'], {
  type: 'region'
});

const regionCodes = [
  'FR',
  'DE',
  'IT',
  'ES',
  'GB',
  'IE',
  'PT',
  'NL',
  'BE',
  'CH',
  'AT',
  'SE',
  'NO',
  'DK',
  'PL',
  'CZ',
  'GR'
];

const flights = Array.from({ length: 500 }, (_, i) => ({
  id: i + 1,
  flightNumber: `AM${1000 + i}`,
  destination: countries.of(regionCodes[i % regionCodes.length])
}));

@Component({
  selector: 'df-demo-pagination-routed-input',
  template: `
    <div class="p-5 d-flex flex-column align-items-center">
      <p class="pb-3 mb-3 text-break border-bottom">
        <strong>Current URL:</strong> <code class="ms-2">{{ url() }}</code>
      </p>
      <table class="table w-auto">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Flight Number</th>
            <th scope="col">Destination</th>
          </tr>
        </thead>
        <tbody>
          @for (flight of flights(); track flight.id) {
            <tr>
              <th scope="row">{{ flight.id }}</th>
              <td>{{ flight.flightNumber }}</td>
              <td>{{ flight.destination }}</td>
            </tr>
          }
        </tbody>
      </table>
      <df-pagination-routed-input
        aria-label="Search result pages"
        [collectionSize]="collectionSize"
        [pageSize]="pageSize"
        [pageRoute]="(page) => ({ url: [], queryParams: { page } })"
        (pageChange)="page.set($event)"
        boundaryLinks
      />
    </div>
  `,
  imports: [DfPaginationRoutedInput]
})
export class DfDemoPaginationRoutedInput {
  private readonly router = inject(Router);
  readonly url = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.toString() ?? '');

  private readonly collectionSize = DATA.length;
  private readonly pageSize = PAGE_SIZE;

  readonly page = signal(1);
  readonly flights = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return flights.slice(start, start + this.pageSize);
  });
}
