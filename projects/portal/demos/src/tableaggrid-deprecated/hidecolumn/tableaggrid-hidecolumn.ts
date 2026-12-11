import { Component, inject, viewChild } from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder } from '@angular/forms';
import { AgGridAngular } from 'ag-grid-angular';
import { AllCommunityModule, ColDef, GetRowIdParams, GridOptions } from 'ag-grid-community';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DfIconButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';

@Component({
  selector: 'df-demo-tableaggrid-deprecated-hidecolumn',
  templateUrl: './tableaggrid-hidecolumn.html',
  imports: [
    AgGridAngular,
    ReactiveFormsModule,
    DfIconButton,
    DfPopover,
    DfPopoverAnchor,
    DfPopoverBody,
    DfPopoverHeader
  ]
})
export class DfdTableaggridDeprecatedHidecolumn {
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
