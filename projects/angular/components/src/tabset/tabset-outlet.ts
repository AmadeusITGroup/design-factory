import { NgTemplateOutlet } from '@angular/common';
import { Component, signal, TemplateRef } from '@angular/core';
import { suppressInitialTransition } from '@design-factory/angular/internals';

/**
 * Renders content for the `DfTabSet` whose `panelOutlet` input references this outlet.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-tabset-outlet',
  imports: [NgTemplateOutlet],
  host: { class: 'df-tabset-outlet' },
  template: `<ng-container [ngTemplateOutlet]="content()" />`
})
export class DfTabSetOutlet {
  /** @internal */
  readonly content = signal<TemplateRef<unknown> | null>(null);

  constructor() {
    suppressInitialTransition();
  }
}
