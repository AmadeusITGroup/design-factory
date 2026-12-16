import { Component, signal } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import { DfIcon } from '@design-factory/angular/icon';
import {
  DfListGroup,
  DfListGroupItemButton,
  DfListGroupItemContent,
  DfListGroupItemDescription,
  DfListGroupItemTitle,
  DfListGroupItemTrailing
} from '@design-factory/angular/list-group';

@Component({
  selector: 'df-demo-list-structured',
  templateUrl: './list-structured.html',
  imports: [
    DfBadge,
    DfIcon,
    DfListGroup,
    DfListGroupItemButton,
    DfListGroupItemContent,
    DfListGroupItemDescription,
    DfListGroupItemTitle,
    DfListGroupItemTrailing
  ]
})
export class DfDemoListStructured {
  protected readonly endpoints = [
    { id: 'bookings', name: 'Bookings', path: '/v2/bookings', method: 'GET' },
    { id: 'payments', name: 'Payments', path: '/v2/payments', method: 'POST' },
    { id: 'refunds', name: 'Refunds', path: '/v2/refunds', method: 'POST' },
    { id: 'archive', name: 'Archive', path: '/v1/archive', method: 'GET' }
  ] as const;
  protected readonly selectedId = signal<string>('bookings');
}
