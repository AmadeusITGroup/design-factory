import { Component } from '@angular/core';

import { ICellRendererAngularComp } from 'ag-grid-angular';
import { _setAriaExpanded, _setAriaLabel, ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'df-demo-advanced-table-expandable-expandrenderer',
  template: `
    @if (params.data.section === 'expandable') {
      <span
        [class.ms-2]="!params.data.expanded"
        [class.fa-chevron-right]="!params.data.expanded"
        [class.fa-chevron-down]="params.data.expanded"
        class="fa-light df-table-expand-icon"
      ></span>
    }
  `
})
export class DfExpandRenderer implements ICellRendererAngularComp {
  public params!: ICellRendererParams;

  agInit(params: ICellRendererParams): void {
    this.params = params;
    if (this.params.data.section === 'expandable') {
      _setAriaExpanded(this.params.eGridCell, this.params.data.expanded ?? false);
      _setAriaLabel(this.params.eGridCell, 'Toggle row expansion');
    }
  }

  refresh(): boolean {
    return false;
  }
}
