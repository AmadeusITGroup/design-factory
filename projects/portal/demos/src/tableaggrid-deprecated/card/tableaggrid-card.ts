import { DfLabel } from '@design-factory/angular/form-field';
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
import { trackWindow } from '@design-factory/angular/breakpoints';
import { NgTemplateOutlet } from '@angular/common';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import { DfPaginationInput } from '@design-factory/angular/pagination';
import { DfSelect } from '@design-factory/angular/select';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

const FILTER_PAG_REGEX = /[^0-9]/g;

interface MyRowData {
  id: string;
  make: string;
  model: string;
  price: number;
}

@Component({
  selector: 'df-demo-tableaggrid-deprecated-card',
  templateUrl: './tableaggrid-card.html',
  imports: [
    NgTemplateOutlet,
    DfCard,
    DfCardBody,
    DfCardHeader,
    DfPaginationInput,
    AgGridAngular,
    DfSelect,
    ReactiveFormsModule,
    DfLabel
  ]
})
export class DfdTableaggridDeprecatedCard {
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

  private readonly isMd = trackWindow('md');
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

  formatInput(input: HTMLInputElement) {
    input.value = input.value.replace(FILTER_PAG_REGEX, '');
  }
}
