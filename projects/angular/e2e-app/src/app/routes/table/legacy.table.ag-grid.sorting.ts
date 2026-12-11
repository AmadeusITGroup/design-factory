import { Component } from '@angular/core';
import { AllCommunityModule, ColDef, GetRowIdParams, GridOptions } from 'ag-grid-community';
import { AgGridAngular } from 'ag-grid-angular';

@Component({
  selector: 'e2e-tableaggrid-sorting',
  template: `
    <p>
      Columns can be set as <strong>sortable</strong> through the <code>columnDefs</code> input.<br />Additional options
      <a href="https://www.ag-grid.com/javascript-data-grid/column-properties/#reference-sort" target="_blank"
        >documented here</a
      >
      allow to control the sorting algorithm and whether an unsorted icon displays.
    </p>

    <ag-grid-angular
      id="df-myGrid-sorting"
      style="width: 700px; height: 240px"
      class="df-table ag-theme-alpine"
      [rowData]="rowData"
      [columnDefs]="columnDefs"
      [defaultColDef]="defaultColDef"
      [gridOptions]="gridOptions"
      theme="legacy"
      [modules]="modules"
    />
  `,
  imports: [AgGridAngular]
})
export class LegacyTableAgGridSorting {
  readonly modules = [AllCommunityModule];
  readonly gridOptions: GridOptions = {
    // Function to generate the aggrid table id from the data you are providing
    // You need to add id for each row of your data
    getRowId: (params: GetRowIdParams): string => {
      return params.data.id;
    }
  };

  readonly defaultColDef: ColDef = {
    flex: 1,
    unSortIcon: true
  };

  // For changing the sorting algorithm follow ag-grid documentation
  readonly columnDefs: ColDef[] = [
    { headerName: 'Make', field: 'make', sortable: true },
    { headerName: 'Model', field: 'model', sortable: true },
    { headerName: 'Price', field: 'price', sortable: true }
  ];

  readonly rowData = [
    { id: '0', make: 'Toyota', model: 'Celica', price: 35000 },
    { id: '1', make: 'Ford', model: 'Mondeo', price: 32000 },
    { id: '2', make: 'VW', model: 'None', price: 10000 },
    { id: '3', make: 'VW1', model: 'None', price: 10000 },
    { id: '4', make: 'VW2', model: 'None', price: 10000 },
    { id: '5', make: 'VW3', model: 'None', price: 10000 }
  ];
}
