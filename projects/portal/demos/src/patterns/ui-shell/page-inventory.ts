import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import { inventoryKpis, stockTrendPeriod } from './data';
import { UiShellStockTrendChart } from './stock-trend-chart';

@Component({
  imports: [DfCard, DfCardBody, DfCardHeader, RouterLink, UiShellStockTrendChart],
  template: `
    <h1 class="h3">Inventory</h1>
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
    <df-card>
      <df-card-header class="flex-row flex-wrap align-items-baseline column-gap-2">
        <h2 class="h5 mb-0">7-Day Stock Trend</h2>
        <span class="small text-muted">{{ stockTrendPeriod }} · units remaining</span>
      </df-card-header>
      <df-card-body>
        <df-demo-ui-shell-stock-trend-chart />
      </df-card-body>
    </df-card>
    <p class="mt-5 mb-0"><a routerLink="fruits">View fruit stock</a></p>
  `
})
export class UiShellInventoryPage {
  protected readonly kpis = inventoryKpis;
  protected readonly stockTrendPeriod = stockTrendPeriod;
}
