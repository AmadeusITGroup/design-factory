import { Component, viewChild } from '@angular/core';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';
import { AgGridAngular } from 'ag-grid-angular';
import {
  AllCommunityModule,
  CellClassParams,
  CellKeyDownEvent,
  ColDef,
  FullWidthCellKeyDownEvent,
  GetRowIdParams,
  GridOptions,
  IRowNode,
  PostSortRowsParams,
  SuppressKeyboardEventParams
} from 'ag-grid-community';
import { DfExpandRenderer } from '../../shared/ag-grid/expand-renderer.component';

type ExpandedRowData = {
  id: string;
  make: string;
  section: 'expanded';
  expandedfrom: string;
};

type ParentRowData = {
  id: string;
  make: string;
  model: string;
  price: number;
  section?: 'expandable';
  expanded?: boolean;
};

type MyRowData = ParentRowData | ExpandedRowData;

@Component({
  selector: 'e2e-tableaggrid-expandable',
  template: `
    <ngb-alert class="mb-5" type="info" [dismissible]="false">
      <strong>Info!</strong> The multi expandable feature is a paid one. Have a look at ag-grid
      <a target="_blank" href="https://www.ag-grid.com/">website</a>.
    </ngb-alert>

    <ag-grid-angular
      id="df-myGrid-expandable"
      style="width: 700px; height: 240px"
      class="df-table ag-theme-alpine"
      [rowData]="rowData"
      [columnDefs]="columnDefs"
      [gridOptions]="gridOptions"
      [postSortRows]="postSortRows"
      [defaultColDef]="defaultColDef"
      (cellKeyDown)="launchToggleWithEnter($event)"
      theme="legacy"
      [modules]="modules"
    />
  `,
  imports: [AgGridAngular, NgbAlert]
})
export class LegacyTableAgGridExpandable {
  readonly modules = [AllCommunityModule];
  readonly gridOptions: GridOptions = {
    // Function to generate the aggrid table id from the data you are providing
    // You need to add id for each row of your data
    getRowId: (params: GetRowIdParams): string => {
      return params.data.id;
    },
    onCellClicked: (e: any) => this.launchToggle(e)
  };

  readonly defaultColDef: ColDef = {
    flex: 1
  };

  readonly columnDefs: ColDef[] = [
    {
      headerName: '',
      field: 'expand',
      // The checkbox column should not be sortable
      sortable: false,
      // Expand feature must have a specific renderer
      cellRenderer: DfExpandRenderer,
      maxWidth: 55,
      // suppress row selection on enter on the expand cell
      suppressKeyboardEvent: (params: SuppressKeyboardEventParams) => params.event.key === 'Enter',
      // The checkbox column should not be filterable
      filter: false
    },
    {
      headerName: 'Make',
      field: 'make',
      // TODO this should be provided by the client depending on the expanded column
      colSpan: (params: any) => {
        if (this.isExpanded(params)) {
          // Here number should be the number of cell - 1 (the expend column)
          // If you want only one cell
          return 3;
        } else {
          return 1;
        }
      },
      cellClass: (params: CellClassParams) => {
        return params.data.section === 'expanded' ? 'ps-8' : '';
      }
    },
    { headerName: 'Model', field: 'model' },
    { headerName: 'Price', field: 'price' }
  ];

  // TODO for documentation section 'expandable' is to verify the toggle call
  // maybe we can use directly the expand flag presence?
  // TODO evaluate a state change of the table --> how we manage the data, how we save it.
  // ex: expand state...
  readonly rowData: ParentRowData[] = [
    { id: '0', make: 'Toyota', model: 'Celica', price: 35000 },
    { id: '1', section: 'expandable', make: 'Ford', model: 'Mondeo', price: 32000, expanded: false },
    { id: '2', make: 'VW', model: 'None', price: 10000 },
    { id: '3', section: 'expandable', make: 'VW1', model: 'None', price: 10000, expanded: false },
    { id: '4', make: 'VW2', model: 'None', price: 10000 },
    { id: '5', make: 'VW3', model: 'None', price: 10000 }
  ];

  // TODO expandedfrom can be used or also a naming convention of the id value...
  // idem for the section: 'expanded' for the isExpanded()
  readonly expandedData: ExpandedRowData[] = [
    { id: '1-expanded', section: 'expanded', make: 'Expanded make form Ford', expandedfrom: '1' },
    { id: '3-expanded', section: 'expanded', make: 'Expanded make from VW1', expandedfrom: '3' }
  ];

  readonly mygrid = viewChild.required<AgGridAngular<MyRowData>>(AgGridAngular);

  // Init sorting with expandable rows
  // TODO maybe we can remove expandedfrom if we keep a naming convention between the two ids.
  // Algo can be optimized
  readonly postSortRows = (param: PostSortRowsParams) => {
    const rowNodes = param.nodes;
    // param.api.
    let nextInsertPos: number;
    const newRowNodes = rowNodes.filter((nodes: any) => !this.isExpanded(nodes));
    const expandedNodes = rowNodes.filter((nodes: any) => this.isExpanded(nodes));
    for (const aNode of expandedNodes) {
      // TODO can we have multiple rows expanded no!
      const newRowNodesLength = newRowNodes.length;
      for (let ii = 0; ii < newRowNodesLength; ii++) {
        if (aNode.data.expandedfrom === newRowNodes[ii].data.id) {
          nextInsertPos = ii + 1;
          if (ii === newRowNodesLength - 1) {
            // newRowNodes.push([]);
            newRowNodes.splice(nextInsertPos, 1, aNode);
          } else {
            newRowNodes.splice(nextInsertPos, 0, aNode);
          }
          break;
        }
      }
    }
    for (let j = 0; j < rowNodes.length; j++) {
      rowNodes.splice(j, 1, newRowNodes[j]);
    }
  };

  isCellKeyDownEvent(cellEvent: any): cellEvent is CellKeyDownEvent {
    return cellEvent.colDef !== undefined;
  }
  // end
  launchToggle(cellEvent: CellKeyDownEvent | FullWidthCellKeyDownEvent) {
    if (this.isCellKeyDownEvent(cellEvent)) {
      if (this.isExpandable(cellEvent) && cellEvent.colDef?.field === 'expand') {
        this.toggleItem(cellEvent);
        cellEvent.event?.preventDefault(); // TODO event is prevented in suppress Key because here it doesn't work.
      }
    }
  }

  launchToggleWithEnter(cellEvent: CellKeyDownEvent | FullWidthCellKeyDownEvent) {
    const KEY_ENTER = 'Enter';
    const event = cellEvent.event as KeyboardEvent;
    const key = event.key;
    const suppress = key === KEY_ENTER;
    if (suppress) {
      this.launchToggle(cellEvent);
    }
  }

  // TODO here naming convention is used...to be verify that we want this (or a section/field in the main row?)
  // By design when we open a new row we close all the other.
  toggleItem(event: CellKeyDownEvent | FullWidthCellKeyDownEvent) {
    const masterRow = event.node;
    const wasMasterRowExpanded = masterRow.data.expanded;
    // const myRow = this.mygrid.api.getRowNode(id);
    // const myRowExtended = this.mygrid.api.getRowNode(id + '-expanded');
    this.closeAllExpandedNode();
    if (!wasMasterRowExpanded) {
      // Need to get the correct row. Here we have only one so this is good.
      const arrayRowExtentedUpdate = [];
      let isExpandedPresent = false;
      // TODO put a function call to get the data here to make this generic?
      for (const row of this.expandedData) {
        if (row.id === masterRow.id + '-expanded') {
          arrayRowExtentedUpdate.push(row);
          isExpandedPresent = true;
          break;
        }
      }
      if (!isExpandedPresent) {
        throw new Error('DF Exception: Expanded row not found');
      }
      // if pagination and last expanded we put the pagination trick in place.
      const myUpdatedData = { ...masterRow.data };
      myUpdatedData.expanded = true;

      this.mygrid().api.applyTransaction({ add: arrayRowExtentedUpdate });

      masterRow.setData(myUpdatedData);
    }
    // TODO put back the focus on the correct cell!!!
    if (masterRow?.rowIndex && this.isCellKeyDownEvent(event)) {
      this.mygrid().api.setFocusedCell(masterRow.rowIndex, event.column);
    }
  }

  closeItem(rowNode: IRowNode) {
    const myRow = this.mygrid().api.getRowNode(rowNode.data.expandedfrom);
    const myUpdatedData = { ...myRow!.data } as ParentRowData;
    const arrayToRemove: MyRowData[] = [];
    arrayToRemove.push(rowNode.data);
    myUpdatedData.expanded = false;
    this.mygrid().api.applyTransaction({ remove: arrayToRemove });
    myRow?.setData(myUpdatedData);
  }

  closeAllExpandedNode() {
    this.mygrid().api.forEachNode((rowNode) => {
      if (this.isExpanded(rowNode)) {
        this.closeItem(rowNode);
      }
    });
  }

  // TODO should be provided by the user as this is business logic
  isExpanded(params: IRowNode<MyRowData>) {
    return params.data!.section === 'expanded';
  }

  isExpandable(params: CellKeyDownEvent | FullWidthCellKeyDownEvent) {
    return params.data?.section === 'expandable';
  }
}
