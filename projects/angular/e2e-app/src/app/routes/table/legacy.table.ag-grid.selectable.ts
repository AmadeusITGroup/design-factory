import { Component, signal, viewChild } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { AllCommunityModule, ColDef, GetRowIdParams, GridOptions, RowSelectionOptions } from 'ag-grid-community';
import { JsonPipe } from '@angular/common';

interface MyRowData {
  id: string;
  make: string;
  model: string;
  price: number;
  disabled?: boolean;
}

@Component({
  selector: 'e2e-tableaggrid-selectable',
  template: `
    <ag-grid-angular
      id="df-myGrid-selectable"
      style="width: 700px; height: 240px"
      class="df-table ag-theme-alpine"
      [rowData]="rowData"
      [columnDefs]="columnDefs"
      [defaultColDef]="defaultColDef"
      [gridOptions]="gridOptions"
      [rowSelection]="rowSelectionOptions"
      (selectionChanged)="updateSelection()"
      theme="legacy"
      [modules]="modules"
    />
    <br />
    Data of the Rows selected:
    <br />
    {{ selectedRows() | json }}
  `,
  imports: [AgGridAngular, JsonPipe]
})
export class LegacyTableAgGridSelectable {
  readonly modules = [AllCommunityModule];
  readonly selectedRows = signal<MyRowData[]>([]);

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

  readonly rowData: MyRowData[] = [
    { id: '0', make: 'Toyota', model: 'Celica', price: 35000, disabled: true },
    { id: '1', make: 'Ford', model: 'Mondeo', price: 32000 },
    { id: '2', make: 'VW', model: 'None', price: 10000 },
    { id: '3', make: 'VW1', model: 'None', price: 10000 },
    { id: '4', make: 'VW2', model: 'None', price: 10000 },
    { id: '5', make: 'VW3', model: 'None', price: 10000 }
  ];
  readonly rowSelectionOptions: RowSelectionOptions<MyRowData> = {
    mode: 'multiRow',
    enableClickSelection: false,
    // To have a select all checkbox
    headerCheckbox: true,
    // Add this to show the selected row with a checkbox
    checkboxes: true
  };

  readonly mygrid = viewChild.required<AgGridAngular<MyRowData>>(AgGridAngular);

  updateSelection() {
    this.selectedRows.set(this.mygrid().api.getSelectedRows());
  }
}
