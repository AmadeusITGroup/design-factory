import { Component } from '@angular/core';
import { AllCommunityModule, ColDef, GetRowIdParams, GridOptions } from 'ag-grid-community';
import { AgGridAngular } from 'ag-grid-angular';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-tableaggrid-deprecated-zebra',
  templateUrl: './tableaggrid-zebra.html',
  imports: [AgGridAngular, DfSeparator]
})
export class DfdTableaggridDeprecatedZebra {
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
