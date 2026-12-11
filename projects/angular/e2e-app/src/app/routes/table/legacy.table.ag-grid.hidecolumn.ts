import { Component, inject, viewChild } from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder } from '@angular/forms';
import { AgGridAngular } from 'ag-grid-angular';
import { AllCommunityModule, ColDef, GetRowIdParams, GridOptions } from 'ag-grid-community';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NgbPopover } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'e2e-tableaggrid-hidecolumn',
  template: `
    <div class="d-flex flex-column">
      <div class="d-flex flex-row-reverse">
        <button
          type="button"
          [ngbPopover]="columnsPopover"
          popoverTitle="Select the columns"
          placement="bottom-end"
          container="body"
          [autoClose]="'outside'"
          aria-label="Select the columns"
          class="btn btn-outline-neutral df-btn-icononly fal fa-cog"
        ></button>
        <ng-template #columnsPopover>
          <form [formGroup]="popupGroup" novalidate>
            <div formArrayName="checkboxArray">
              @for (item of columnDefs; track item; let i = $index) {
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" value="" [id]="item.field" [formControlName]="i" />
                  <label class="form-check-label" [for]="item.field">{{ item.field }}</label>
                  <!-- did not custom the checkbox label: need to think of a solution here (translation...)-->
                </div>
              }
            </div>
          </form>
        </ng-template>
      </div>
      <br />
      <ag-grid-angular
        #mygrid
        id="df-myGrid-hidecolumn"
        style="width: 700px; height: 240px"
        class="df-table ag-theme-alpine"
        [rowData]="rowData"
        [columnDefs]="columnDefs"
        [defaultColDef]="defaultColDef"
        [gridOptions]="gridOptions"
        theme="legacy"
        [modules]="modules"
      />
    </div>
  `,
  imports: [AgGridAngular, ReactiveFormsModule, NgbPopover]
})
export class LegacyTableAgGridHidecolumn {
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

  // Show hide column
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly popupGroup = this.formBuilder.group({
    checkboxArray: this.formBuilder.array(this.columnDefs.map(() => this.formBuilder.control(true)))
  });

  constructor() {
    this.popupGroup.controls.checkboxArray.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
      for (let i = 0; i < value.length; i++) {
        const fieldValue = this.columnDefs[i].field;
        if (fieldValue !== undefined) {
          this.mygrid().api.setColumnsVisible([fieldValue], value[i]);
        }
      }
    });
  }
}
