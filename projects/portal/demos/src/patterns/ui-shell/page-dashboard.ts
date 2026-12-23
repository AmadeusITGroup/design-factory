import { Component } from '@angular/core';
import { DfBadge, type DfBadgeType } from '@design-factory/angular/badge';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import {
  DfListGroup,
  DfListGroupItem,
  DfListGroupItemContent,
  DfListGroupItemDescription,
  DfListGroupItemTitle,
  DfListGroupItemTrailing
} from '@design-factory/angular/list-group';
import {
  activeDeliveries,
  dashboardKpis,
  lowStockAlertCount,
  lowStockItems,
  operationalKpis,
  operationalKpisPeriod,
  type UiShellDeliveryStatus
} from './data';

const deliveryBadgeTypes: Record<UiShellDeliveryStatus, DfBadgeType> = {
  'On route': 'info',
  Loading: 'warning',
  Delivered: 'success'
};

@Component({
  imports: [
    DfBadge,
    DfCard,
    DfCardBody,
    DfCardHeader,
    DfListGroup,
    DfListGroupItem,
    DfListGroupItemContent,
    DfListGroupItemDescription,
    DfListGroupItemTitle,
    DfListGroupItemTrailing
  ],
  styles: `
    .stock-thumbnail {
      flex: 0 0 auto;
      width: 2rem;
      height: 2rem;
    }
  `,
  template: `
    <h1 class="h3">Dashboard</h1>
    <div class="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-4 mt-1 mb-4">
      @for (kpi of kpis; track kpi.label) {
        <div class="col">
          <df-card class="h-100">
            <df-card-body>
              <p class="small text-muted mb-1">{{ kpi.label }}</p>
              <p class="h2 font-monospace fw-bold mb-1" [class]="'text-' + kpi.valueTone">{{ kpi.value }}</p>
              <p class="small mb-0" [class]="'text-' + kpi.trendTone">{{ kpi.trend }}</p>
            </df-card-body>
          </df-card>
        </div>
      }
    </div>
    <div class="row row-cols-1 row-cols-xl-2 g-4 mb-4">
      <div class="col">
        <df-card class="h-100">
          <df-card-header class="flex-row align-items-center justify-content-between gap-2">
            <h2 class="h5 mb-0">Low Stock Alerts</h2>
            <df-badge type="danger" size="sm">{{ lowStockAlertCount }} items</df-badge>
          </df-card-header>
          <ul dfListGroup borderless aria-label="Low Stock Alerts">
            @for (item of lowStockItems; track item.sku) {
              <li dfListGroupItem>
                <span class="stock-thumbnail bg-warning-subtle rounded" aria-hidden="true"></span>
                <df-list-group-item-content>
                  <df-list-group-item-title>{{ item.name }}</df-list-group-item-title>
                  <df-list-group-item-description class="font-monospace">{{ item.sku }}</df-list-group-item-description>
                </df-list-group-item-content>
                <df-list-group-item-trailing class="flex-column align-items-end gap-0">
                  <span class="font-monospace fw-bold text-danger">{{ item.units }} units</span>
                  <span class="small text-muted">min {{ item.minimum }}</span>
                </df-list-group-item-trailing>
              </li>
            }
          </ul>
        </df-card>
      </div>
      <div class="col">
        <df-card class="h-100">
          <df-card-header>
            <h2 class="h5 mb-0">Active Deliveries</h2>
          </df-card-header>
          <ul dfListGroup borderless aria-label="Active Deliveries">
            @for (delivery of deliveries; track delivery.id) {
              <li dfListGroupItem>
                <span class="small font-monospace text-muted">{{ delivery.id }}</span>
                <df-list-group-item-content>
                  <df-list-group-item-title>{{ delivery.supplier }}</df-list-group-item-title>
                  <df-list-group-item-description>
                    {{ delivery.items }} items · ETA {{ delivery.eta }}
                  </df-list-group-item-description>
                </df-list-group-item-content>
                <df-list-group-item-trailing>
                  <df-badge [type]="deliveryBadgeTypes[delivery.status]">{{ delivery.status }}</df-badge>
                </df-list-group-item-trailing>
              </li>
            }
          </ul>
        </df-card>
      </div>
    </div>
    <df-card>
      <df-card-header>
        <h2 class="h5 mb-0">Operational KPIs — {{ operationalKpisPeriod }}</h2>
      </df-card-header>
      <df-card-body>
        <div class="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-4">
          @for (kpi of operationalKpis; track kpi.label) {
            <div class="col">
              <p class="small text-muted mb-0">{{ kpi.label }}</p>
              <p class="h3 font-monospace fw-bold mb-0">{{ kpi.value }}</p>
              <p class="small text-success mb-0">{{ kpi.trend }}</p>
            </div>
          }
        </div>
      </df-card-body>
    </df-card>
  `
})
export class UiShellDashboardPage {
  protected readonly kpis = dashboardKpis;
  protected readonly lowStockAlertCount = lowStockAlertCount;
  protected readonly lowStockItems = lowStockItems;
  protected readonly deliveries = activeDeliveries;
  protected readonly deliveryBadgeTypes = deliveryBadgeTypes;
  protected readonly operationalKpis = operationalKpis;
  protected readonly operationalKpisPeriod = operationalKpisPeriod;
}
