import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItem } from '@design-factory/angular/list-group';

@Component({
  selector: 'df-demo-list-basic',
  templateUrl: './list-basic.html',
  imports: [DfListGroup, DfListGroupItem]
})
export class DfDemoListBasic {
  protected readonly items = [
    { id: 'flights', label: 'Flights' },
    { id: 'hotels', label: 'Hotels' },
    { id: 'cars', label: 'Car rentals' },
    { id: 'trains', label: 'Trains' }
  ] as const;
}
