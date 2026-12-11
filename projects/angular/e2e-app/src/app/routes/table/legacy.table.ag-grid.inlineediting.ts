import { AfterViewInit, Component, ElementRef, inject, OnDestroy, viewChild, DOCUMENT } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { GridApi, GridReadyEvent, CellClickedEvent, ColDef, AllCommunityModule } from 'ag-grid-community';

@Component({
  selector: 'e2e-tableaggrid-inlineediting',
  template: `
    <!-- Keep the viewport height stable while AG Grid lays out its rows. -->
    <ag-grid-angular
      #mygrid
      id="df-myGrid-inlineediting"
      style="width: 700px; height: 320px"
      class="df-table ag-theme-alpine"
      [rowData]="rowData"
      [columnDefs]="columnDefs"
      [defaultColDef]="defaultColDef"
      [editType]="'fullRow'"
      (gridReady)="onGridReady($event)"
      (cellClicked)="onCellClicked($event)"
      (rowEditingStopped)="onRowEditingStopped($event)"
      theme="legacy"
      [modules]="modules"
    />
  `,
  imports: [AgGridAngular]
})
export class LegacyTableAgGridInlineediting implements AfterViewInit, OnDestroy {
  readonly modules = [AllCommunityModule];
  readonly gridElement = viewChild.required('mygrid', { read: ElementRef });

  private editingRowIndex: number | undefined;
  readonly defaultColDef: ColDef = {
    flex: 1,
    editable: true
  };
  clearFocusCell = (e: Event) => {
    const container = this.gridElement().nativeElement;
    if (!container.contains(e.target)) {
      this.gridApi?.clearFocusedCell();
    }
  };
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
      field: 'make',
      cellEditor: 'agTextCellEditor'
    },
    {
      headerName: 'Model',
      field: 'model',
      cellEditor: 'agTextCellEditor'
    },
    {
      headerName: 'Price',
      field: 'price',
      cellEditor: 'agTextCellEditor'
    }
  ];
  private readonly document = inject(DOCUMENT);

  ngAfterViewInit() {
    // TODO put this outside the angular zone ?
    this.document.body.addEventListener('mouseup', this.clearFocusCell);
  }

  ngOnDestroy() {
    this.document.body.removeEventListener('mouseup', this.clearFocusCell);
  }

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
  }

  onCellClicked($event: CellClickedEvent) {
    // check whether the current row is already opened in edit or not
    if (this.editingRowIndex !== $event.rowIndex && $event.rowIndex) {
      $event.api.setFocusedCell($event.rowIndex, 'make');
      $event.api.startEditingCell({
        rowIndex: $event.rowIndex,
        colKey: $event.column.getColId()
      });
      this.editingRowIndex = $event.rowIndex;
    }
  }

  onRowEditingStopped($event: { data: any }) {
    console.log($event.data);
    console.log('call server to save');
  }
}
