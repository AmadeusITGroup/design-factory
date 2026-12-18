import { Component, signal } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import { DfIconButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import {
  DfListGroup,
  DfListGroupItem,
  DfListGroupItemButton,
  DfListGroupItemContent,
  DfListGroupItemDescription,
  DfListGroupItemTitle,
  DfListGroupItemTrailing
} from '@design-factory/angular/list-group';

@Component({
  imports: [
    DfBadge,
    DfIcon,
    DfIconButton,
    DfListGroup,
    DfListGroupItem,
    DfListGroupItemButton,
    DfListGroupItemContent,
    DfListGroupItemDescription,
    DfListGroupItemTitle,
    DfListGroupItemTrailing
  ],
  styleUrls: ['./list-group.demo.scss'],
  template: `
    <div id="container" class="list-group-stage">
      <h3>Static rows with actions</h3>
      <ul id="list-group-static" dfListGroup aria-label="Auditors">
        @for (auditor of auditors; track auditor.name) {
          <li dfListGroupItem>
            <df-list-group-item-content>
              <df-list-group-item-title>{{ auditor.name }}</df-list-group-item-title>
              <df-list-group-item-description>{{ auditor.role }}</df-list-group-item-description>
            </df-list-group-item-content>
            <df-list-group-item-trailing centered>
              {{ auditor.updated }}
              <button
                dfIconButton
                variant="neutral"
                appearance="text"
                size="sm"
                class="fa-light fa-ellipsis-vertical"
                [attr.aria-label]="'More actions for ' + auditor.name"
              ></button>
            </df-list-group-item-trailing>
          </li>
        }
      </ul>

      <h3>As buttons</h3>
      <div id="list-group-buttons" dfListGroup role="group" aria-label="Endpoints">
        @for (endpoint of endpoints; track endpoint.name; let index = $index) {
          <button
            dfListGroupItem
            [active]="selectedButton() === index"
            [disabled]="disabledIndex === index"
            (click)="selectedButton.set(index)"
          >
            <df-icon class="fa-light fa-plug" />
            <df-list-group-item-content>
              <df-list-group-item-title>{{ endpoint.name }}</df-list-group-item-title>
              <df-list-group-item-description>{{ endpoint.path }}</df-list-group-item-description>
            </df-list-group-item-content>
            <df-list-group-item-trailing>
              <df-badge type="info">{{ endpoint.method }}</df-badge>
            </df-list-group-item-trailing>
          </button>
        }
      </div>

      <h3>Long content</h3>
      <ul id="list-group-long" dfListGroup class="list-group-narrow">
        <li dfListGroupItem>
          <df-list-group-item-content>
            <df-list-group-item-title>
              A title long enough to wrap on several lines without any truncation by the component
            </df-list-group-item-title>
            <df-list-group-item-description>
              A description that also wraps on several lines; truncation is up to the consumer
            </df-list-group-item-description>
          </df-list-group-item-content>
          <df-list-group-item-trailing>
            <df-badge type="neutral">12</df-badge>
          </df-list-group-item-trailing>
        </li>
      </ul>
    </div>
  `
})
export class ListGroupStructured {
  readonly auditors = [
    { name: 'Jane Cooper', role: 'Lead auditor', updated: '12 Nov' },
    { name: 'Wade Warren', role: 'Reviewer', updated: '3 Oct' },
    { name: 'Esther Howard', role: 'Observer', updated: '28 Sep' }
  ];
  readonly endpoints = [
    { name: 'Bookings', path: '/v2/bookings', method: 'GET' },
    { name: 'Payments', path: '/v2/payments', method: 'POST' },
    { name: 'Archive', path: '/v1/archive', method: 'GET' }
  ];
  readonly disabledIndex = 2;
  readonly selectedButton = signal(0);
}
