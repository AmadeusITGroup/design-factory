export interface Person {
  id: string;
  age: number;
  name: string;
  gender: string;
  company: string;
  email: string;
  phone: string;
}

export interface AirportData {
  isCity: boolean;
  airportName?: string;
  cityName: string;
  iataCode: string;
  country: string;
}

export interface Seat {
  id: string;
  name: string;
  disabled?: boolean;
}

export const SELECT_PEOPLE_DATA: Person[] = [
  {
    id: '5a15b13c36e7a7f00cf0d7cb',
    age: 23,
    name: 'Karyn Wright very long to test with a very long naaaaaaaaaaaaaaaaaaaaaammmmmmmmmmmmmmmmmmmmmmmeeeeeeeee',
    gender: 'Female',
    company: 'ZOLAR',
    email: 'karynwright@zolar.com',
    phone: '+1 (851) 583-2547'
  },
  {
    id: '5a15b13c663ea0af9ad0dae8',
    age: 25,
    name: 'Mendoza Ruiz',
    gender: 'Male',
    company: 'ZYTRAX',
    email: 'mendozaruiz@zytrax.com',
    phone: '+1 (904) 536-2020'
  },
  {
    id: '5a15b13cc9eeb36511d65acf',
    age: 39,
    name: 'Rosales Russell',
    gender: 'Male',
    company: 'ELEMANTRA',
    email: 'rosalesrussell@elemantra.com',
    phone: '+1 (868) 473-3073'
  },
  {
    id: '5a15b13ca51b0aaf8a99c05a',
    age: 28,
    name: 'Franklin James',
    gender: 'Male',
    company: 'CAXT',
    email: 'franklinjames@caxt.com',
    phone: '+1 (868) 539-2984'
  },
  {
    id: '5a15b13cc3b9381ffcb1d6f7',
    age: 24,
    name: 'Elsa Bradley',
    gender: 'Female',
    company: 'MATRIXITY',
    email: 'elsabradley@matrixity.com',
    phone: '+1 (994) 583-3850'
  },
  {
    id: '5a15b13ce58cb6ff62c65164',
    age: 40,
    name: 'Pearson Thompson',
    gender: 'Male',
    company: 'EZENT',
    email: 'pearsonthompson@ezent.com',
    phone: '+1 (917) 537-2178'
  },
  {
    id: '5a15b13c90b95eb68010c86e',
    age: 32,
    name: 'Ina Pugh',
    gender: 'Female',
    company: 'MANTRIX',
    email: 'inapugh@mantrix.com',
    phone: '+1 (917) 450-2372'
  },
  {
    id: '5a15b13c2b1746e12788711f',
    age: 25,
    name: 'Nguyen Elliott',
    gender: 'Male',
    company: 'PORTALINE',
    email: 'nguyenelliott@portaline.com',
    phone: '+1 (905) 491-3377'
  }
];

export const SELECT_AIRPORT_DATA: AirportData[] = [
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
