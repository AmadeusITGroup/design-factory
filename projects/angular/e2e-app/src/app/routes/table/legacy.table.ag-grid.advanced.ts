import {
  AfterViewInit,
  Component,
  computed,
  effect,
  inject,
  Injector,
  signal,
  SimpleChanges,
  untracked,
  viewChild
} from '@angular/core';
import { DfFloatingfilterAggrid } from '../../shared/ag-grid/floating-filter.component';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AgGridAngular } from 'ag-grid-angular';
import { DfExpandRenderer } from '../../shared/ag-grid/expand-renderer.component';
import {
  AllCommunityModule,
  CellClassParams,
  CellKeyDownEvent,
  ColDef,
  ColSpanParams,
  FilterChangedEvent,
  FullWidthCellKeyDownEvent,
  GetRowIdParams,
  GridOptions,
  IRowNode,
  ModelUpdatedEvent,
  PaginationChangedEvent,
  PostSortRowsParams,
  RowSelectionOptions,
  SuppressKeyboardEventParams,
  ValueGetterParams
} from 'ag-grid-community';
import { DfCustomNoRowsOverlay } from '../../shared/ag-grid/no-rows-overlay.component';
import { LegacyGridPagination } from '../../shared/ag-grid/legacy-pagination.component';
import { NgTemplateOutlet } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { matchesMediaQuery } from '../../shared/matches-media-query';
import { NgbPopover } from '@ng-bootstrap/ng-bootstrap/popover';

interface myRowType {
  id: string;
  make: string;
  model: string;
  price: number;
  section?: string;
  expanded?: boolean;
  expandedfrom?: string;
}

export const postSortRowsFn = (
  param: PostSortRowsParams<myRowType>,
  isExpanded: (params: IRowNode<myRowType>) => boolean = (params: IRowNode<myRowType>) =>
    params.data!.section === 'expanded'
): void => {
  const rowNodes = param.nodes;
  let nextInsertPos: number;
  const newRowNodes = rowNodes.filter((nodes) => !isExpanded(nodes));
  const expandedNodes = rowNodes.filter((nodes) => isExpanded(nodes));
  for (const aNode of expandedNodes) {
    // TODO can we have multiple rows expanded no!
    const newRowNodesLength = newRowNodes.length;
    for (let ii = 0; ii < newRowNodesLength; ii++) {
      if (aNode.data!.expandedfrom === newRowNodes[ii].data!.id) {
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

@Component({
  selector: 'e2e-tableaggrid-advanced',
  host: { class: 'm-6', style: 'display: flow-root' },
  template: `
    <form class="form-sm" [formGroup]="pageNbrOfItemsGroup" novalidate>
      <ng-template #myItemsPerPage>
        <div class="form-group ms-auto d-flex flex-nowrap df-pagination-secondary-elements">
          <label for="grid-page-size" class="form-label d-flex align-items-center text-nowrap mb-0"
            >Items per page</label
          >
          <select id="grid-page-size" class="form-select form-select-sm ms-3" formControlName="list">
            @for (size of pageSizeOptions; track size) {
              <option [ngValue]="size">{{ size }}</option>
            }
          </select>
        </div>
      </ng-template>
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
        <div class="d-flex flex-column align-items-stretch">
          <ag-grid-angular
            id="myGrid2"
            class="df-table ag-theme-alpine df-aggrid-filtered"
            [rowData]="rowData"
            [columnDefs]="columnDefs"
            [gridOptions]="gridOptions"
            [suppressMenuHide]="true"
            [rowSelection]="rowSelectionOptions"
            [postSortRows]="postSortRows"
            (cellKeyDown)="launchToggleWithEnter($event)"
            [paginationPageSize]="paginationAgGridPageSize()"
            [pagination]="true"
            [suppressPaginationPanel]="true"
            [domLayout]="domLayout"
            (paginationChanged)="handleEvent($event)"
            (modelUpdated)="handleEvent($event)"
            (filterChanged)="onFilterChanged($event)"
            (sortChanged)="onSortChanged()"
            theme="legacy"
            [modules]="modules"
          />
          <div class="d-flex justify-content-between align-items-center w-100 my-5">
            <span class="d-flex align-items-center df-pagination-secondary-elements">
              {{ tableItemsNumber() }} of {{ collectionSize() }} items</span
            >
            <div
              [class.start-0]="!isSmallScreen()"
              [class.position-absolute]="!isSmallScreen()"
              [class.end-0]="!isSmallScreen()"
              class="d-flex justify-content-center"
            >
              @if (collectionSize() > paginationPageSize()) {
                <e2e-legacy-grid-pagination
                  [pageSize]="paginationPageSize()"
                  [collectionSize]="collectionSize()"
                  [page]="page()"
                  (pageChange)="onBtPage($event)"
                  [boundaryLinks]="!isSmallScreen()"
                />
              }
            </div>
            @if (!isSmallScreen()) {
              <ng-container [ngTemplateOutlet]="myItemsPerPage" />
            }
          </div>
          @if (isSmallScreen()) {
            <ng-container [ngTemplateOutlet]="myItemsPerPage" />
          }
        </div>
      </div>
    </form>
  `,
  imports: [AgGridAngular, ReactiveFormsModule, LegacyGridPagination, NgTemplateOutlet, NgbPopover]
})
export class LegacyTableAgGridAdvanced implements AfterViewInit {
  readonly modules = [AllCommunityModule];
  readonly gridOptions: GridOptions = {
    defaultColDef: {
      filter: true,
      floatingFilter: true,
      flex: 1,
      unSortIcon: true
    },
    // Function to generate the aggrid table id from the data you are providing
    // You need to add id for each row of your data
    getRowId: (params: GetRowIdParams): string => {
      return params.data.id;
    },
    onCellClicked: (e: any) => this.launchToggle(e),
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
  readonly domLayout = 'autoHeight';
  readonly columnDefs: ColDef[] = [
    {
      headerName: '',
      field: 'expand',
      // The expand column should not be sortable
      sortable: false,
      // Expand feature must have a specific renderer
      cellRenderer: DfExpandRenderer,
      maxWidth: 55,
      // suppress row selection on click on the expand cell
      suppressKeyboardEvent: (params: SuppressKeyboardEventParams) => params.event.key === 'Enter',
      // The checkbox column should not be filterable
      filter: false
    },
    {
      headerName: 'Make',
      field: 'make',
      sortable: true,
      filter: 'agTextColumnFilter',
      filterParams: {
        // TODO do we need it?
        filterOptions: ['contains', 'notContains'],
        // To remove specific character for the search.
        textFormatter: (r: null | string) => {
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
        maxNumConditions: 1,
        // TODO see how we can custom this and provide it to users
        textCustomComparator: (filter: string, value: { toString: () => string }, filterText: string) => {
          const filterTextLowerCase = filterText.toLowerCase();
          const valueLowerCase = value.toString().toLowerCase();

          switch (filter) {
            case 'contains':
              return valueLowerCase.indexOf(filterTextLowerCase) >= 0;
            case 'notContains':
              return valueLowerCase.indexOf(filterTextLowerCase) === -1;
            case 'equals':
              return valueLowerCase === filterTextLowerCase;
            case 'notEqual':
              return valueLowerCase !== filterTextLowerCase;
            case 'startsWith':
              return valueLowerCase.indexOf(filterTextLowerCase) === 0;
            case 'endsWith': {
              const index = valueLowerCase.lastIndexOf(filterTextLowerCase);
              return index >= 0 && index === valueLowerCase.length - filterTextLowerCase.length;
            }
            default:
              // should never happen
              console.log('No custom filter option found' + filter);
              return false;
          }
        }
      },
      floatingFilterComponent: DfFloatingfilterAggrid,
      suppressHeaderMenuButton: true,
      suppressFloatingFilterButton: true,
      // TODO this should be provided by the client depending on the expanded column
      colSpan: (params: ColSpanParams<myRowType>) => {
        if (this.isExpanded(params)) {
          // Here number should be the number of cell - 1 (the expend column)
          // If you want only one cell
          // TODO call be automatically calculated?
          return 3;
        } else {
          return 1;
        }
      },
      filterValueGetter: (params: ValueGetterParams) => {
        // For expanded row return the value of the main row
        // To avoid being not expanded in cas of filter activated
        if (params.data.expandedfrom) {
          const rowNode = params.api.getRowNode(params.data.expandedfrom);
          if (rowNode) {
            return params.api.getCellValue({ rowNode, colKey: params.column.getColId() });
          }
          return rowNode;
        }
        if (params.node) {
          return params.api.getCellValue({ rowNode: params.node, colKey: params.column.getColId() });
        }
      },
      cellClass: (params: CellClassParams) => {
        return params.data.section === 'expanded' ? 'ps-8' : '';
      }
    },
    { headerName: 'Model', field: 'model', sortable: false, suppressHeaderMenuButton: true, filter: false },
    { headerName: 'Price', field: 'price', sortable: false, suppressHeaderMenuButton: true, filter: false }
  ];
  readonly rowData: myRowType[] = [
    { id: '0', make: 'Toyota', model: 'Celica', price: 35000 },
    { id: '1', section: 'expandable', make: 'Ford', model: 'Mondeo', price: 32000, expanded: false },
    { id: '2', make: 'VW', model: 'None', price: 10000 },
    { id: '3', section: 'expandable', make: 'VW1', model: 'None', price: 10000, expanded: false },
    { id: '4', make: 'VW2', model: 'None', price: 10000 },
    { id: '5', make: 'VW3', model: 'None', price: 10000 }
  ];
  readonly rowSelectionOptions: RowSelectionOptions<myRowType> = {
    mode: 'multiRow',
    enableClickSelection: false,
    // To have a select all checkbox
    headerCheckbox: true,
    // Add this to show the selected row with a checkbox
    checkboxes: true,
    isRowSelectable: (params) => !this.isExpanded(params),
    hideDisabledCheckboxes: true
  };

  // TODO for documentation section 'expandable' is to verify the toggle call
  // maybe we can use directly the expand flag presence?
  // TODO evaluate a state change of the table --> how we manage the data, how we save it.
  // ex: expand state...
  readonly mygrid = viewChild.required<AgGridAngular<myRowType>>(AgGridAngular);

  // TODO expandedfrom can be used or also a naming convention of the id value...
  // Expandable feature
  readonly postSortRows: (param: PostSortRowsParams) => void;
  // Pagination
  readonly pageSizeOptions = [2, 4, 5, 10, 15];
  // triggeredChangedEvent = signal<PaginationChangedEvent | ModelUpdatedEvent | undefined>(undefined);
  readonly isOneRowExpanded = signal(false);
  readonly collectionSize = signal(this.rowData.length);
  readonly paginationPageSize = signal(this.pageSizeOptions[0]);
  // The pagination trick is to add 1 for the page size of the ag-grid table
  readonly paginationAgGridPageSize = computed(() => {
    if (this.isOneRowExpanded()) {
      return this.paginationPageSize() + 1;
    } else {
      return this.paginationPageSize();
    }
  });
  readonly tableItemsNumber = signal(0);
  // current page from the pagination feature
  readonly page = signal(1);
  // adjusted page for the ag-grid pagination
  readonly pageAgGrid = computed(() => this.page() - 1);
  private readonly isMd = matchesMediaQuery('(min-width: 768px)');
  readonly isSmallScreen = computed(() => !this.isMd());
  private readonly _injector = inject(Injector);
  // idem for the section: 'expanded' for the isExpanded()
  private readonly expandedData = [
    { id: '1-expanded', section: 'expanded', make: 'Expanded make from Ford', expandedfrom: '1' },
    { id: '3-expanded', section: 'expanded', make: 'Expanded make from VW1', expandedfrom: '3' }
  ];
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly pageNbrOfItemsGroup = this.formBuilder.group({
    list: [this.paginationPageSize()]
  });
  // Show hide column
  readonly popupGroup = this.formBuilder.group({
    checkboxArray: this.formBuilder.array(this.columnDefs.map(() => true))
  });

  constructor() {
    this.pageNbrOfItemsGroup.controls.list.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
      if (this.paginationPageSize() !== value) {
        this.closeAllExpandedNode();
        this.paginationPageSize.set(value);
      }
    });

    // Init popover to show/hide column
    this.popupGroup.controls.checkboxArray.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
      for (let i = 0; i < value.length; i++) {
        const fieltStr = this.columnDefs[i].field;
        if (fieltStr) {
          this.mygrid().api.setColumnsVisible([fieltStr], value[i]);
        }
      }
    });

    // Init expandable rows
    // TODO maybe we can remove expandedfrom if we keep a naming convention between the two ids.
    // Also can be optimized
    this.postSortRows = (param: PostSortRowsParams) => postSortRowsFn(param, this.isExpanded);
  }

  ngAfterViewInit() {
    const grid = this.mygrid();
    const originalNgOnChanges = grid['ngOnChanges'];
    grid['ngOnChanges'] = function (changes: SimpleChanges) {
      // Get the current page before the ngOnChanges
      const currentPage = grid.api.paginationGetCurrentPage();
      // Call the original ngOnChanges
      originalNgOnChanges.apply(this, [changes]);
      for (const propName in changes) {
        if (propName === 'paginationPageSize' && currentPage !== undefined) {
          grid.api.paginationGoToPage(currentPage);
        }
      }
    };
    effect(
      () => {
        const pageAgGrid = this.pageAgGrid();
        untracked(() => this.mygrid().api.paginationGoToPage(pageAgGrid));
      },
      { injector: this._injector }
    );
  }

  // Handle event from the ag-grid
  handleEvent(event: PaginationChangedEvent | ModelUpdatedEvent) {
    const pageAgGrid = this.pageAgGrid();
    const isOneRowExpanded = this.isOneRowExpanded();
    if (event !== undefined) {
      // adjust collection size
      if (isOneRowExpanded) {
        this.collectionSize.set(event.api.paginationGetRowCount() - event.api.paginationGetTotalPages());
      } else {
        this.collectionSize.set(event.api.paginationGetRowCount());
      }
      // adjust tableItemsNumber
      if (isOneRowExpanded) {
        this.tableItemsNumber.set(event.api.getRenderedNodes().length - 1);
      } else {
        this.tableItemsNumber.set(event.api.getRenderedNodes().length);
      }
      event.api.paginationGoToPage(pageAgGrid);
    }
  }

  // Pagination change page. By design when we change page we close all expanded row.
  onBtPage(page: number) {
    this.closeAllExpandedNode();
    this.page.set(page);
  }

  // By design close all other expanded row when we expand a new one, filter or sort.
  // TO be used in case of filtering + expand
  onFilterChanged(ev: FilterChangedEvent) {
    // For the expandable feature
    this.closeAllExpandedNode();
    // For the overlay feature
    if (ev.api.getRenderedNodes().length === 0) {
      ev.api.showNoRowsOverlay();
    } else {
      ev.api.hideOverlay();
    }
  }

  // To be used in case of sorting + expand
  onSortChanged() {
    this.closeAllExpandedNode();
  }

  isCellKeyDownEvent(cellEvent: any): cellEvent is CellKeyDownEvent {
    return cellEvent.colDef !== undefined;
  }

  // end
  launchToggle(cellEvent: CellKeyDownEvent | FullWidthCellKeyDownEvent) {
    if (this.isCellKeyDownEvent(cellEvent)) {
      if (this.isExpandable(cellEvent) && cellEvent.colDef?.field === 'expand') {
        cellEvent.event?.preventDefault();
        cellEvent.event?.stopPropagation();
        this.toggleItem(cellEvent);
      }
    }
  }

  launchToggleWithEnter(cellEvent: CellKeyDownEvent | FullWidthCellKeyDownEvent) {
    const KEY_ENTER = 'Enter';
    const event = cellEvent.event as KeyboardEvent;
    const key = event?.key;
    const suppress = key === KEY_ENTER;
    if (suppress) {
      this.launchToggle(cellEvent);
    }
  }

  // TODO here naming convention is used...to be verify that we want this (or a section/field in the main row?)
  // By design when we open a new row we close all the other.
  toggleItem(event: CellKeyDownEvent<myRowType> | FullWidthCellKeyDownEvent<myRowType>) {
    const masterRow = event.node;
    const gridApi = this.mygrid().api;
    // Save the status of the master row
    const isMasterRowExpanded = masterRow.data?.expanded ?? false;

    // Store focus information before any operations
    const shouldRestoreFocus = this.isCellKeyDownEvent(event) && masterRow.data;
    const targetColumn = shouldRestoreFocus ? event.column : null;
    const targetRowId = masterRow.data?.id;

    // Blur current focus to prevent AG Grid from managing it during transactions
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    // By design when we open a new row we close all the other.
    this.closeAllExpandedNode(); // change the status of master row expanded
    if (!isMasterRowExpanded && masterRow.data !== undefined) {
      const arrayRowExtendedUpdate: myRowType[] = [];
      for (const row of this.expandedData) {
        if (row.id === masterRow.id + '-expanded') {
          // push new ...
          arrayRowExtendedUpdate.push({ ...row, expandedfrom: masterRow.id, model: '', price: 0 });
          // if we have one row to add we put the pagination trick in place.
          this.isOneRowExpanded.set(true);
          break;
        }
      }
      if (!this.isOneRowExpanded()) {
        throw new Error('DF Exception: Expanded row not found');
      }
      masterRow.setData({ ...masterRow.data, expanded: true });

      // and we add the rows
      if (masterRow.rowIndex !== null) {
        this.activeNewPagination(masterRow.rowIndex, arrayRowExtendedUpdate);
      } else {
        gridApi.applyTransaction({ add: arrayRowExtendedUpdate });
      }

      // Restore focus after all transactions are complete
      if (shouldRestoreFocus && targetRowId && targetColumn) {
        requestAnimationFrame(() => {
          const updatedRow = gridApi.getRowNode(targetRowId);
          if (updatedRow?.rowIndex !== null && updatedRow?.rowIndex !== undefined) {
            gridApi.setFocusedCell(updatedRow.rowIndex, targetColumn);
          }
        });
      }
    }
  }

  activeNewPagination(indexExpanded: number, arrayCurrentRowExtendedUpdate: myRowType[]) {
    // Here is the trick to keep same pagination in place for every page I add
    // a fake expanded row (that will be removed by any action filter, sort...) at
    // the beginning of each page without the current expanded row
    const gridApi = this.mygrid().api;
    const currentPaginationSize = gridApi.paginationGetPageSize();
    const arrayRowExtendedUpdate: myRowType[] = [];
    gridApi.forEachNodeAfterFilterAndSort((rowNode, index) => {
      if (index % currentPaginationSize === 0) {
        const myUpdatedData = { ...rowNode.data! };
        myUpdatedData.expandedfrom = rowNode.data!.id;
        myUpdatedData.id = rowNode.data!.id + '-expanded';
        myUpdatedData.section = 'expanded';
        arrayRowExtendedUpdate.push(myUpdatedData);
      }
      if (index === indexExpanded) {
        arrayRowExtendedUpdate.pop();
        const myUpdatedData = { ...arrayCurrentRowExtendedUpdate[0] };
        myUpdatedData.section = 'expanded';
        arrayRowExtendedUpdate.push(myUpdatedData);
      }
    });
    if (arrayRowExtendedUpdate.length > 0) {
      gridApi.applyTransaction({ add: arrayRowExtendedUpdate });
    }
  }

  closeAllExpandedNode() {
    if (this.isOneRowExpanded()) {
      const gridApi = this.mygrid().api;
      const expandedRows: myRowType[] = [];

      // Collect all expanded rows
      gridApi.forEachNode((rowNode) => {
        if (this.isExpanded(rowNode)) {
          expandedRows.push(rowNode.data!);
          // Update master row to mark as not expanded
          const masterRow = gridApi.getRowNode(rowNode.data!.expandedfrom!);
          if (masterRow?.data) {
            masterRow.setData({ ...masterRow.data, expanded: false });
          }
        }
      });

      // Remove all expanded rows in a single transaction
      if (expandedRows.length > 0) {
        gridApi.applyTransaction({ remove: expandedRows });
      }

      this.isOneRowExpanded.set(false);
    }
  }

  // TODO should be provided by the user as this is business logic
  isExpanded(params: IRowNode<myRowType> | ColSpanParams<myRowType>) {
    return params.data!.section === 'expanded';
  }

  isSelectable(params: IRowNode<myRowType>) {
    return !this.isExpanded(params);
  }

  isExpandable(params: CellKeyDownEvent | FullWidthCellKeyDownEvent) {
    return params.data.section === 'expandable';
  }
}
