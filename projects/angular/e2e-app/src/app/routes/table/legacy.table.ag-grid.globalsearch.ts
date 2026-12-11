import { Component, effect, inject, Injector, signal } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { AllCommunityModule, ColDef, FilterChangedEvent, GridApi, GridReadyEvent } from 'ag-grid-community';
import { DfCustomNoRowsOverlay } from '../../shared/ag-grid/no-rows-overlay.component';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'e2e-tableaggrid-globalsearch',
  template: `
    <div class="d-flex flex-row">
      <div class="flex-grow-1">
        <div class="w-100">
          <div class="row">
            <div class="col-6">
              <label class="form-label" for="legacy-grid-search">Global search field:</label>
              <div class="input-group mb-5">
                <span class="input-group-text fal fa-search" aria-hidden="true"></span>
                <input
                  #searchInput
                  class="form-control"
                  id="legacy-grid-search"
                  type="search"
                  [formField]="filter"
                  placeholder="Search"
                />
                @if (search()) {
                  <button
                    type="button"
                    class="btn btn-outline-neutral df-btn-icononly fal fa-xmark"
                    aria-label="Clear input"
                    (click)="search.set(''); searchInput.focus()"
                  ></button>
                }
              </div>
            </div>
          </div>
          <ag-grid-angular
            id="df-myGrid-globalsearch"
            style="width: 100%"
            class="df-table ag-theme-alpine df-aggrid-filtered"
            [rowData]="rowData"
            [domLayout]="domLayout"
            [columnDefs]="columnDefs"
            [defaultColDef]="defaultColDef"
            (gridReady)="onGridReady($event)"
            (filterChanged)="filterChanged($event)"
            [noRowsOverlayComponent]="noRowsOverlayComponent"
            [noRowsOverlayComponentParams]="noRowsOverlayComponentParams"
            theme="legacy"
            [modules]="modules"
          />
        </div>
      </div>
    </div>
  `,
  imports: [AgGridAngular, FormField]
})
export class LegacyTableAgGridGlobalsearch {
  readonly modules = [AllCommunityModule];
  protected readonly search = signal('');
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
