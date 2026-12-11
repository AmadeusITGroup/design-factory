export interface AirportData {
  isCity: boolean;
  airportName?: string;
  cityName: string;
  iataCode: string;
  country: string;
}

export const AIRPORT_DATA: AirportData[] = [
  {
    isCity: false,
    airportName: 'Beauvais Tille',
    cityName: 'Paris',
    iataCode: 'BVA',
    country: 'France'
  },
  {
    isCity: false,
    airportName: 'Chalons Vatry',
    cityName: 'Paris',
    iataCode: 'XCR',
    country: 'France'
  },
  {
    isCity: false,
    airportName: 'Charles De Gaulle',
    cityName: 'Paris',
    iataCode: 'CDG',
    country: 'France'
  },
  {
    isCity: false,
    airportName: 'Le Bourget',
    cityName: 'Paris',
    iataCode: 'LBG',
    country: 'France'
  },
  {
    isCity: false,
    airportName: 'Orly',
    cityName: 'Paris',
    iataCode: 'ORY',
    country: 'France'
  }
];

export const AIRPORT_CITY_DATA: AirportData[] = [
  {
    isCity: true,
    airportName: 'Paris, France - All Airports',
    cityName: 'Paris',
    iataCode: 'PAR',
    country: 'France'
  }
];
