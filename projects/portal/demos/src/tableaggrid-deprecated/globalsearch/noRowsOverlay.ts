import { Component } from '@angular/core';
import { INoRowsOverlayParams } from 'ag-grid-community';
import { INoRowsOverlayAngularComp } from 'ag-grid-angular';

@Component({
  selector: 'df-demo-advanced-table-globalsearch-no-rows-overlay',
  template: ` <div class="ag-overlay-loading-center df-tables-aggrid-overlay-withfilter">
    <h3>{{ params.noRowsMessageFunc().title }}</h3>
    <p>{{ params.noRowsMessageFunc().content }}</p>
  </div>`
})
export class DfCustomNoRowsOverlay implements INoRowsOverlayAngularComp {
  public params!: INoRowsOverlayParams & { noRowsMessageFunc: () => { title: string; content: string } };

  agInit(params: INoRowsOverlayParams & { noRowsMessageFunc: () => { title: string; content: string } }): void {
    this.params = params;
  }
}
