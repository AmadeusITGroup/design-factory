import { DfLabel } from '@design-factory/angular/form-field';
import { Component, inject, signal, viewChild, computed } from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder } from '@angular/forms';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfPaginationInput } from '@design-factory/angular/pagination';
import { AgGridAngular } from 'ag-grid-angular';
import {
  AllCommunityModule,
  ColDef,
  GetRowIdParams,
  GridOptions,
  ModelUpdatedEvent,
  PaginationChangedEvent
} from 'ag-grid-community';
import { DfSelect } from '@design-factory/angular/select';
import { NgTemplateOutlet } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

const FILTER_PAG_REGEX = /[^0-9]/g;

@Component({
  selector: 'df-demo-tableaggrid-deprecated-pagination',
  templateUrl: './tableaggrid-pagination.html',
  imports: [AgGridAngular, ReactiveFormsModule, DfPaginationInput, NgTemplateOutlet, DfSelect, DfLabel]
})
export class DfdTableaggridDeprecatedPagination {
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
  private readonly isMd = trackWindow('md');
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

  formatInput(input: HTMLInputElement) {
    input.value = input.value.replace(FILTER_PAG_REGEX, '');
  }
}
