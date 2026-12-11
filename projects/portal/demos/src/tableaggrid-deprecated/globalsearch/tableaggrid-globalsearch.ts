import { Component, effect, inject, Injector, signal } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { AllCommunityModule, ColDef, FilterChangedEvent, GridApi, GridReadyEvent } from 'ag-grid-community';
import { DfCustomNoRowsOverlay } from './noRowsOverlay';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInputGroup, DfInput, DfInputClear } from '@design-factory/angular/input';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-tableaggrid-deprecated-globalsearch',
  templateUrl: './tableaggrid-globalsearch.html',
  imports: [AgGridAngular, FormField, DfFormField, DfLabel, DfInputGroup, DfInput, DfInputClear]
})
export class DfdTableaggridDeprecatedGlobalsearch {
  readonly modules = [AllCommunityModule];
  private readonly search = signal('');
  readonly filter = form(this.search);
  private readonly injector = inject(Injector);

  readonly domLayout: 'normal' | 'autoHeight' | 'print' = 'autoHeight';

  readonly rowData = [
    { id: '0', make: 'Toyota', model: 'Celica', price: 35000 },
    { id: '1', make: 'Ford', model: 'Mondeo', price: 32000 },
    { id: '2', make: 'VW', model: 'None', price: 10000 },
    { id: '3', make: 'VW1', model: 'None', price: 10000 },
    { id: '4', make: 'VW2', model: 'None', price: 10000 },
    { id: '5', make: 'VW3', model: 'None', price: 10000 }
  ];
  gridApi!: GridApi;
  readonly columnDefs: ColDef[] = [
    {
      headerName: 'Make',
      field: 'make'
    },
    {
      headerName: 'Model',
      field: 'model'
    },
    {
      headerName: 'Price',
      field: 'price'
    }
  ];

  readonly defaultColDef: ColDef = {
    flex: 1
  };

  filterChanged(ev: FilterChangedEvent) {
    if (ev.api.getRenderedNodes().length === 0) {
      this.gridApi.showNoRowsOverlay();
    } else {
      this.gridApi.hideOverlay();
    }
  }

  readonly noRowsOverlayComponent = DfCustomNoRowsOverlay;
  readonly noRowsOverlayComponentParams = {
    noRowsMessageFunc: () => ({
      title: 'No results found.',
      content: 'Your search returned zero results. Try again with a different filter...'
    })
  };

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
    effect(
      () => {
        this.gridApi.setGridOption('quickFilterText', this.search());
      },
      { injector: this.injector }
    );
  }
}
