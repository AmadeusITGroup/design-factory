import { Component } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import {
  AllCommunityModule,
  ColDef,
  FilterChangedEvent,
  GetRowIdParams,
  GridApi,
  GridOptions,
  GridReadyEvent
} from 'ag-grid-community';
import { DfFloatingfilterAggrid } from '../../shared/ag-grid/floating-filter.component';
import { DfCustomNoRowsOverlay } from '../../shared/ag-grid/no-rows-overlay.component';

@Component({
  selector: 'e2e-tableaggrid-filtering',
  template: `
    <ag-grid-angular
      id="df-myGrid-filtering"
      style="width: 700px; height: 240px"
      class="df-table ag-theme-alpine"
      [rowData]="rowData"
      [columnDefs]="columnDefs"
      [gridOptions]="gridOptions"
      (gridReady)="onGridReady($event)"
      (filterChanged)="filterChanged($event)"
      theme="legacy"
      [modules]="modules"
    />
  `,
  imports: [AgGridAngular]
})
export class LegacyTableAgGridFiltering {
  readonly modules = [AllCommunityModule];
  readonly gridOptions: GridOptions = {
    defaultColDef: {
      filter: true,
      floatingFilter: true,
      flex: 1
    },
    // Function to generate the aggrid table id from the data you are providing
    // You need to add id for each row of your data
    getRowId: (params: GetRowIdParams): string => {
      return params.data.id;
    },
    // Add this to remove the active icon filter in the menu title
    icons: {
      filter: '<i></i>'
    },
    noRowsOverlayComponent: DfCustomNoRowsOverlay,
    noRowsOverlayComponentParams: {
      noRowsMessageFunc: () => {
        return {
          title: 'No results found.',
          content: 'Your search returned zero results. Try again with a different filter...'
        };
      }
    }
  };

  readonly columnDefs: ColDef[] = [
    {
      headerName: 'Make',
      field: 'make',
      filter: 'agTextColumnFilter',
      filterParams: {
        // TODO what we are recommanding?
        filterOptions: ['contains', 'notContains'],
        // To remove specific character for the search.
        textFormatter: (r: any) => {
          if (r == null) {
            return null;
          }
          return r
            .toLowerCase()
            .replace(/\s/g, '')
            .replace(/[àáâãäå]/g, 'a')
            .replace(/æ/g, 'ae')
            .replace(/ç/g, 'c')
            .replace(/[èéêë]/g, 'e')
            .replace(/[ìíîï]/g, 'i')
            .replace(/ñ/g, 'n')
            .replace(/[òóôõö]/g, 'o')
            .replace(/œ/g, 'oe')
            .replace(/[ùúûü]/g, 'u')
            .replace(/[ýÿ]/g, 'y')
            .replace(/\W/g, '');
        },
        debounceMs: 0,
        maxNumConditions: 1
      },
      floatingFilterComponent: DfFloatingfilterAggrid,
      // We open the menu in the component itself. We don't need the aggrid button
      suppressHeaderMenuButton: true,
      // In the menu we directly apply the filtering.
      suppressFloatingFilterButton: true
    },
    {
      filter: 'agTextColumnFilter',
      floatingFilterComponent: DfFloatingfilterAggrid,
      // We open the menu in the component itself. We don't need the aggrid button
      suppressHeaderMenuButton: true,
      // In the menu we directly apply the filtering.
      suppressFloatingFilterButton: true,
      headerName: 'Model',
      field: 'model'
    },
    {
      filter: 'agNumberColumnFilter',
      floatingFilterComponent: DfFloatingfilterAggrid,
      // We open the menu in the component itself. We don't need the aggrid button
      suppressHeaderMenuButton: true,
      // In the menu we directly apply the filtering.
      suppressFloatingFilterButton: true,
      headerName: 'Price',
      field: 'price'
    }
  ];

  readonly rowData = [
    { id: '0', make: 'Toyota', model: 'Celica', price: 35000 },
    { id: '1', make: 'Ford', model: 'Mondeo', price: 32000 },
    { id: '2', make: 'VW', model: 'None', price: 10000 },
    { id: '3', make: 'VW1', model: 'None', price: 10000 },
    { id: '4', make: 'VW2', model: 'None', price: 10000 },
    { id: '5', make: 'VW3', model: 'None', price: 10000 }
  ];
  gridApi!: GridApi;

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
  }

  filterChanged(ev: FilterChangedEvent) {
    if (ev.api.getRenderedNodes().length === 0) {
      this.gridApi.showNoRowsOverlay();
    } else {
      this.gridApi.hideOverlay();
    }
  }
}
