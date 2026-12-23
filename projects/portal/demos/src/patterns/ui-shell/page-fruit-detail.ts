import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DfAlert, DfAlertDetails, DfAlertTitle } from '@design-factory/angular/alert';
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from '@design-factory/angular/breadcrumb';
import { DfButton } from '@design-factory/angular/button';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import { DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu } from '@design-factory/angular/scrollspy';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { fruits, restockThresholdKg } from './data';

@Component({
  imports: [
    DatePipe,
    DfAlert,
    DfAlertDetails,
    DfAlertTitle,
    DfBreadcrumb,
    DfBreadcrumbItem,
    DfBreadcrumbLink,
    DfButton,
    DfCard,
    DfCardBody,
    DfCardHeader,
    DfScrollSpy,
    DfScrollSpyFragment,
    DfScrollSpyItem,
    DfScrollSpyMenu,
    DfTab,
    DfTabContent,
    DfTabSet,
    RouterLink
  ],
  styles: `
    .details {
      max-height: 24rem;
    }

    .scrollspy-menu {
      flex: 0 0 10rem;
    }
  `,
  template: `
    <df-breadcrumb aria-label="Breadcrumb">
      <df-breadcrumb-item><a dfBreadcrumbLink routerLink="../..">Inventory</a></df-breadcrumb-item>
      <df-breadcrumb-item><a dfBreadcrumbLink routerLink="..">Fruits</a></df-breadcrumb-item>
      <df-breadcrumb-item>{{ fruit()?.name ?? 'Not found' }}</df-breadcrumb-item>
    </df-breadcrumb>

    @if (fruit(); as fruit) {
      <div class="d-flex flex-wrap align-items-center gap-4 mt-4 mb-5">
        <h1 class="h3 mb-0">{{ fruit.name }}</h1>
        <button dfButton class="ms-auto">Create restock order</button>
      </div>

      <df-tabset [aria-label]="fruit.name + ' details'">
        <df-tab label="Overview">
          <ng-template dfTabContent>
            <div class="row g-5 pt-5">
              <div class="col-12 col-xl-7 d-flex gap-4">
                <df-scrollspy-menu class="scrollspy-menu d-none d-md-block" [scrollSpy]="spy" aria-label="On this page">
                  <df-scrollspy-item fragment="description">Description</df-scrollspy-item>
                  <df-scrollspy-item fragment="storage">Storage</df-scrollspy-item>
                  <df-scrollspy-item fragment="quality">Quality checks</df-scrollspy-item>
                  <df-scrollspy-item fragment="sales">Sales</df-scrollspy-item>
                </df-scrollspy-menu>
                <div dfScrollSpy #spy="dfScrollSpy" class="details flex-grow-1 overflow-auto" tabindex="0">
                  <h2 class="h5" dfScrollSpyFragment="description">Description</h2>
                  <p>
                    {{ fruit.name }} belong to the {{ fruit.category.toLowerCase() }} fruit category.
                    {{ fruit.supplier }} supplies them, with the last delivery on
                    {{ fruit.lastDelivery | date: 'MMMM d, y' }}.
                  </p>
                  <p>Track the stock level daily to keep shelves full without wasting fresh products.</p>
                  <h2 class="h5" dfScrollSpyFragment="storage">Storage</h2>
                  <p>Store them in a cool, dry room, away from direct sunlight.</p>
                  <p>Check the temperature of the storage room every morning and keep it stable.</p>
                  <h2 class="h5" dfScrollSpyFragment="quality">Quality checks</h2>
                  <p>Inspect every delivery on arrival and remove damaged products before they reach the shelves.</p>
                  <p>Record any issue in the delivery report so the supplier can act on it.</p>
                  <h2 class="h5" dfScrollSpyFragment="sales">Sales</h2>
                  <p>Sales are steady during the week and peak on Saturdays.</p>
                  <p>Plan the restock orders a day ahead of the peak to avoid running out.</p>
                </div>
              </div>
              <div class="col-12 col-xl-5">
                <df-card>
                  <df-card-header>
                    <h2 class="h5 mb-0">Stock level</h2>
                  </df-card-header>
                  <df-card-body class="d-flex flex-column gap-4">
                    @switch (fruit.status) {
                      @case ('Low stock') {
                        <df-alert type="warning">
                          <df-alert-title>Restock soon</df-alert-title>
                          <df-alert-details>
                            Stock is under the {{ restockThresholdKg }} kg threshold. Order now to keep up with sales.
                          </df-alert-details>
                        </df-alert>
                      }
                      @case ('Out of stock') {
                        <df-alert type="danger">
                          <df-alert-title>Out of stock</df-alert-title>
                          <df-alert-details
                            >Create a restock order to sell {{ fruit.name.toLowerCase() }} again.</df-alert-details
                          >
                        </df-alert>
                      }
                    }
                    <dl class="row row-cols-1 row-cols-sm-3 g-3 mb-0">
                      <div class="col">
                        <div class="border rounded-2 p-3 h-100">
                          <dt class="small fw-normal">Current stock</dt>
                          <dd class="h5 mb-0">{{ fruit.quantityKg }} kg</dd>
                        </div>
                      </div>
                      <div class="col">
                        <div class="border rounded-2 p-3 h-100">
                          <dt class="small fw-normal">Restock threshold</dt>
                          <dd class="h5 mb-0">{{ restockThresholdKg }} kg</dd>
                        </div>
                      </div>
                      <div class="col">
                        <div class="border rounded-2 p-3 h-100">
                          <dt class="small fw-normal">Last delivery</dt>
                          <dd class="h5 mb-0">{{ fruit.lastDelivery | date: 'MMMM d' }}</dd>
                        </div>
                      </div>
                    </dl>
                  </df-card-body>
                </df-card>
              </div>
            </div>
          </ng-template>
        </df-tab>
        <df-tab label="Order history">
          <ng-template dfTabContent><p class="pt-5">This tab has no content in this example.</p></ng-template>
        </df-tab>
        <df-tab label="Suppliers">
          <ng-template dfTabContent><p class="pt-5">This tab has no content in this example.</p></ng-template>
        </df-tab>
      </df-tabset>
    } @else {
      <h1 class="h3 mt-4">We can't find this fruit</h1>
      <p>Go back to the fruit list and select another one. <a routerLink="..">Back to fruits</a></p>
    }
  `
})
export class UiShellFruitDetailPage {
  private readonly paramMap = toSignal(inject(ActivatedRoute).paramMap);

  protected readonly restockThresholdKg = restockThresholdKg;
  protected readonly fruit = computed(() => {
    const slug = this.paramMap()?.get('fruit');
    return fruits.find((fruit) => fruit.slug === slug);
  });
}
