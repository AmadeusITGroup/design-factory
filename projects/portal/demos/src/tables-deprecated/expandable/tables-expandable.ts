import { Component, signal } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-tables-deprecated-expandable',
  templateUrl: './tables-expandable.html',
  imports: [DfIconButton]
})
export class DfdTablesDeprecatedExpandable {
  readonly isExpanded = signal(false);

  toggleRow() {
    this.isExpanded.update((v) => !v);
  }
}
