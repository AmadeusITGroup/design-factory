import { Component, signal } from '@angular/core';

interface AirportData {
  airportName?: string;
  cityName: string;
  iataCode: string;
  country: string;
}

@Component({
  selector: 'df-demo-list-deprecated-button',
  templateUrl: './list-button.html'
})
export class DfdListDeprecatedButton {
  readonly items: AirportData[] = [
    {
      airportName: 'Paris, France - All Airports',
      cityName: 'Paris',
      iataCode: 'PAR',
      country: 'France'
    },
    { airportName: 'Beauvais Tille', cityName: 'Paris', iataCode: 'BVA', country: 'France' },
    { airportName: 'Chalons Vatry', cityName: 'Paris', iataCode: 'XCR', country: 'France' },
    { airportName: 'Charles De Gaulle', cityName: 'Paris', iataCode: 'CDG', country: 'France' },
    { airportName: 'Le Bourget', cityName: 'Paris', iataCode: 'LBG', country: 'France' },
    { airportName: 'Orly', cityName: 'Paris', iataCode: 'ORY', country: 'France' }
  ];
  readonly selected = signal(0);
  readonly disabled = 4;

  onClick(index: number) {
    if (index !== this.disabled) {
      this.selected.set(index);
    }
  }
}
