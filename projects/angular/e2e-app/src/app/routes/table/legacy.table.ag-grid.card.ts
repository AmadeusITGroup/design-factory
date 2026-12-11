import { Component, viewChild, signal, inject, computed } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AgGridAngular } from 'ag-grid-angular';
import {
  AllCommunityModule,
  ColDef,
  GetRowIdParams,
  GridOptions,
  ModelUpdatedEvent,
  PaginationChangedEvent
} from 'ag-grid-community';
import { matchesMediaQuery } from '../../shared/matches-media-query';
import { NgTemplateOutlet } from '@angular/common';
import { LegacyGridPagination } from '../../shared/ag-grid/legacy-pagination.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface MyRowData {
  id: string;
  make: string;
  model: string;
  price: number;
}

@Component({
  selector: 'e2e-tableaggrid-card',
  template: `
    <form class="form-sm" [formGroup]="pageNbrOfItemsGroup" novalidate>
      <div class="card">
        <div class="card-header">
          <h3>Project</h3>
        </div>
        <ng-template #myItemsPerPage>
          <div class="form-group ms-auto d-flex flex-nowrap">
            <label for="grid-page-size" class="form-label d-flex align-items-center text-nowrap mb-0"
              >Items per page</label
            >
            <select id="grid-page-size" class="form-select form-select-sm ms-3" formControlName="list">
              @for (size of pageSizeOptions; track size) {
                <option [ngValue]="size">{{ size }}</option>
              }
            </select>
          </div>
        </ng-template>
        <ag-grid-angular
          id="df-myGrid-in-card"
          class="df-table ag-theme-alpine df-in-card-table"
          [rowData]="rowData"
          [columnDefs]="columnDefs"
          [defaultColDef]="defaultColDef"
          [gridOptions]="gridOptions"
          [paginationPageSize]="paginationPageSize()"
          [pagination]="true"
          domLayout="autoHeight"
          [suppressPaginationPanel]="true"
          (modelUpdated)="update($event)"
          (paginationChanged)="update($event)"
          theme="legacy"
          [modules]="modules"
        />
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center w-100">
            <span class="d-flex align-items-center df-pagination-secondary-elements me-auto">
              {{ tableItemsNumber() }} of {{ collectionSize }} items</span
            >
            @if (collectionSize > paginationPageSize()) {
              <e2e-legacy-grid-pagination
                [pageSize]="paginationPageSize()"
                [collectionSize]="collectionSize"
                [page]="page"
                (pageChange)="onBtPage($event)"
                [boundaryLinks]="!isSmallScreen()"
              />
            }
            @if (!isSmallScreen()) {
              <ng-container [ngTemplateOutlet]="myItemsPerPage" />
            }
          </div>
          @if (isSmallScreen()) {
            <ng-container [ngTemplateOutlet]="myItemsPerPage" />
          }
        </div>
      </div>
    </form>
  `,
  imports: [NgTemplateOutlet, LegacyGridPagination, AgGridAngular, ReactiveFormsModule]
})
export class LegacyTableAgGridCard {
  readonly modules = [AllCommunityModule];
  readonly gridOptions: GridOptions = {
    // Function to generate the aggrid table id from the data you are providing
    // You need to add id for each row of your data
    getRowId: (params: GetRowIdParams<MyRowData>): string => {
      return params.data.id;
    }
  };

  readonly defaultColDef: ColDef = {
    flex: 1
  };
  readonly columnDefs: ColDef[] = [
    { headerName: 'Make', field: 'make' },
    { headerName: 'Model', field: 'model' },
    { headerName: 'Price', field: 'price' }
  ];

  readonly rowData: MyRowData[] = [
    { id: '0', make: 'Toyota', model: 'Celica', price: 35000 },
    { id: '1', make: 'Ford', model: 'Mondeo', price: 32000 },
    { id: '2', make: 'VW', model: 'None', price: 10000 },
    { id: '3', make: 'VW1', model: 'None', price: 10000 },
    { id: '4', make: 'VW2', model: 'None', price: 10000 },
    { id: '5', make: 'VW3', model: 'None', price: 10001 },
    { id: '6', make: 'VW4', model: 'None', price: 10003 },
    { id: '7', make: 'VW5', model: 'None', price: 10004 }
  ];

  readonly mygrid = viewChild.required<AgGridAngular<MyRowData>>(AgGridAngular);

  // pagination
  readonly pageSizeOptions = [2, 4, 5];
  readonly paginationPageSize = signal(this.pageSizeOptions[0]);
  readonly collectionSize = this.rowData.length;
  readonly pageNbrOfItemsGroup = inject(NonNullableFormBuilder).group({
    list: [this.paginationPageSize()]
  });
  readonly tableItemsNumber = signal(0);

  private readonly isMd = matchesMediaQuery('(min-width: 768px)');
  readonly isSmallScreen = computed(() => !this.isMd());

  constructor() {
    this.pageNbrOfItemsGroup.controls.list.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
      this.paginationPageSize.set(value);
    });
  }

  get page(): number {
    return (this.mygrid().api?.paginationGetCurrentPage() ?? 0) + 1;
  }

  update(ev: PaginationChangedEvent | ModelUpdatedEvent) {
    this.tableItemsNumber.set(ev.api.getRenderedNodes().length);
  }

  // Pagination change page. By design when we change page we close all expanded row.
  onBtPage(page: number) {
    const gridApi = this.mygrid().api;
    // Attention Specific in case of expandable feature
    // this.closeAllExpandedNode();
    // - 1 as aggrid is counting from page 0 (compared to df-pagination).
    gridApi.paginationGoToPage(page - 1);
  }
}
