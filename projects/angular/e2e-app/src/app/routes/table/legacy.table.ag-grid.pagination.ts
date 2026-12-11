import { Component, inject, signal, viewChild, computed } from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder } from '@angular/forms';
import { matchesMediaQuery } from '../../shared/matches-media-query';
import { LegacyGridPagination } from '../../shared/ag-grid/legacy-pagination.component';
import { AgGridAngular } from 'ag-grid-angular';
import {
  AllCommunityModule,
  ColDef,
  GetRowIdParams,
  GridOptions,
  ModelUpdatedEvent,
  PaginationChangedEvent
} from 'ag-grid-community';
import { NgTemplateOutlet } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'e2e-tableaggrid-pagination',
  template: `
    <form class="form-sm" [formGroup]="pageNbrOfItemsGroup" novalidate>
      <ng-template #myItemsPerPage>
        <div class="form-group ms-auto d-flex flex-nowrap df-pagination-secondary-elements">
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
      <div class="d-flex flex-column align-items-stretch">
        <ag-grid-angular
          id="df-myGrid-pagination"
          class="df-table ag-theme-alpine"
          [rowData]="rowData"
          [columnDefs]="columnDefs"
          [defaultColDef]="defaultColDef"
          [gridOptions]="gridOptions"
          [paginationPageSize]="paginationPageSize()"
          [pagination]="true"
          [domLayout]="domLayout"
          [suppressPaginationPanel]="true"
          (modelUpdated)="update($event)"
          (paginationChanged)="update($event)"
          theme="legacy"
          [modules]="modules"
        />
        <div class="d-flex justify-content-between align-items-center my-5 w-100">
          <span class="d-flex align-items-center text-nowrap df-pagination-secondary-elements">
            {{ tableItemsNumber() }} of {{ collectionSize }} items</span
          >
          <div
            [class.start-0]="!isSmallScreen()"
            [class.position-absolute]="!isSmallScreen()"
            [class.end-0]="!isSmallScreen()"
            class="d-flex justify-content-center"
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
          </div>
          @if (!isSmallScreen()) {
            <ng-container [ngTemplateOutlet]="myItemsPerPage" />
          }
        </div>
        @if (isSmallScreen()) {
          <ng-container [ngTemplateOutlet]="myItemsPerPage" />
        }
      </div>
    </form>
  `,
  imports: [AgGridAngular, ReactiveFormsModule, LegacyGridPagination, NgTemplateOutlet]
})
export class LegacyTableAgGridPagination {
  readonly modules = [AllCommunityModule];
  readonly gridOptions: GridOptions = {
    // Function to generate the aggrid table id from the data you are providing
    // You need to add id for each row of your data
    getRowId: (params: GetRowIdParams): string => {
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

  readonly rowData = [
    { id: '0', make: 'Toyota', model: 'Celica', price: 35000 },
    { id: '1', make: 'Ford', model: 'Mondeo', price: 32000 },
    { id: '2', make: 'VW', model: 'None', price: 10000 },
    { id: '3', make: 'VW1', model: 'None', price: 10000 },
    { id: '4', make: 'VW2', model: 'None', price: 10000 },
    { id: '5', make: 'VW3', model: 'None', price: 10000 }
  ];

  readonly mygrid = viewChild.required(AgGridAngular);

  // pagination
  readonly pageSizeOptions = [2, 4, 5, 10, 15];
  readonly paginationPageSize = signal(this.pageSizeOptions[0]);
  readonly collectionSize = this.rowData.length;
  readonly pageNbrOfItemsGroup = inject(NonNullableFormBuilder).group({
    list: [this.paginationPageSize()]
  });
  readonly tableItemsNumber = signal(0);
  // TODO row Height we could https://plnkr.co/edit/?open=app%2Fapp.component.ts&preview
  readonly domLayout: 'normal' | 'autoHeight' | 'print' = 'autoHeight';
  private readonly isMd = matchesMediaQuery('(min-width: 768px)');
  readonly isSmallScreen = computed(() => !this.isMd());

  constructor() {
    // Init pagination
    this.pageNbrOfItemsGroup.controls['list'].valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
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
    // Attention Specific in case of expandable feature
    // this.closeAllExpandedNode();
    // - 1 as aggrid is counting from page 0 (compared to df-pagination).
    this.mygrid().api.paginationGoToPage(page - 1);
  }
}
