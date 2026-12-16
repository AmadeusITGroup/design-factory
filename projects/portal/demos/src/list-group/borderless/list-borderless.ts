import { Component } from '@angular/core';
import { DfCard, DfCardHeader } from '@design-factory/angular/card';
import { DfListGroup, DfListGroupItem } from '@design-factory/angular/list-group';

@Component({
  selector: 'df-demo-list-borderless',
  templateUrl: './list-borderless.html',
  styles: `
    .list-borderless-card {
      max-width: 22rem;
    }
  `,
  imports: [DfCard, DfCardHeader, DfListGroup, DfListGroupItem]
})
export class DfDemoListBorderless {
  protected readonly details = [
    { id: 'card', label: 'Card ending 4242' },
    { id: 'date', label: 'Paid on 12 March' },
    { id: 'total', label: 'Total: EUR 248.00' }
  ] as const;
}
