import { Component } from '@angular/core';
import { ColDef, GetRowIdParams, GridOptions, AllCommunityModule } from 'ag-grid-community';
import { AgGridAngular } from 'ag-grid-angular';

@Component({
  selector: 'e2e-tableaggrid-interactive',
  template: `
    <ag-grid-angular
      id="df-myGrid-basic"
      class="df-table ag-theme-alpine"
      [rowData]="rowData"
      [columnDefs]="columnDefs"
      [gridOptions]="gridOptions"
      [domLayout]="domLayout"
      [defaultColDef]="defaultColDef"
      [modules]="modules"
      theme="legacy"
    />
  `,
  imports: [AgGridAngular]
})
export class LegacyTableAgGridInteractive {
  readonly modules = [AllCommunityModule];
  readonly domLayout: 'normal' | 'autoHeight' | 'print' = 'autoHeight';

  readonly gridOptions: GridOptions = {
    // Function to generate the aggrid table id from the data you are providing
    // You need to add id for each row of your data
    getRowId: (params: GetRowIdParams): string => {
      return params.data.id;
    }
  };

  readonly columnDefs: ColDef[] = [
    { headerName: 'Make', field: 'make' },
    { headerName: 'Model', field: 'model' },
    { headerName: 'Price', field: 'price' }
  ];

  readonly defaultColDef: ColDef = {
    flex: 1
  };

  readonly rowData = [
    { id: '0', make: 'Toyota', model: 'Celica', price: 35000 },
    { id: '1', make: 'Ford', model: 'Mondeo', price: 32000 },
    { id: '2', make: 'VW', model: 'None', price: 10000 },
    { id: '3', make: 'VW1', model: 'None', price: 10000 },
    { id: '4', make: 'VW2', model: 'None', price: 10000 },
    { id: '5', make: 'VW3', model: 'None', price: 10000 }
  ];
}
