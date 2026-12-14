import { Component, signal } from '@angular/core';
import { DfListGroup, DfListGroupItemButton } from '@design-factory/angular/list-group';

@Component({
  selector: 'df-demo-list-button',
  templateUrl: './list-button.html',
  imports: [DfListGroup, DfListGroupItemButton]
})
export class DfDemoListButton {
  protected readonly agents = [
    { id: 'jane', name: 'Jane Cooper', disabled: false },
    { id: 'wade', name: 'Wade Warren', disabled: false },
    { id: 'esther', name: 'Esther Howard', disabled: false },
    { id: 'cody', name: 'Cody Fisher (unavailable)', disabled: true }
  ] as const;
  protected readonly selectedId = signal<string>('jane');
}
