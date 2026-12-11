import { Component, input, output } from '@angular/core';

@Component({
  selector: 'df-demo-breadcrumbs-deprecated-basic-in-out',
  templateUrl: './breadcrumbs-basic-in-out.html'
})
export class NgbdBreadcrumbsBasicInOut {
  // Array of items to be displayed
  readonly hierarchy = input(['Level 1', 'Level 2', 'Level 3', 'Current Page']);
  // Event triggered on item click
  readonly itemSelection = output<string>();
  // Active item index
  private activeItemIndex = 0;

  onItemClick(item: string) {
    this.activeItemIndex = this.hierarchy().indexOf(item);
    this.itemSelection.emit(item);
  }

  onArrowClick() {
    this.itemSelection.emit(this.hierarchy()[this.activeItemIndex > 0 ? this.activeItemIndex - 1 : 0]);
  }
}
