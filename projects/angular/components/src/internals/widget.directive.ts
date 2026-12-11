import { Directive, OnChanges, SimpleChanges } from '@angular/core';
import type { Widget } from '@design-factory/core/types';
import type { AngularWidget } from './types';

/**
 * An abstract base class for widget directives, providing common functionality
 * for Angular components that interact with widgets.
 *
 * @template W - The type of the widget.
 */
@Directive()
export abstract class AgnosWidgetDirective<W extends Widget> implements OnChanges {
  // eslint-disable-next-line @angular-eslint/prefer-inject
  constructor(protected readonly _agnosWidget: AngularWidget<W>) {}

  /** @internal */
  ngOnChanges(changes: SimpleChanges): void {
    const patchData: any = {};
    for (const [key, simpleChange] of Object.entries(changes)) {
      if (simpleChange !== undefined) {
        patchData[key] = simpleChange.currentValue;
      }
    }
    this._agnosWidget.patch(patchData);
  }

  /**
   * Access to the widget state.
   */
  protected get state(): AngularWidget<W>['state'] {
    return this._agnosWidget.state;
  }

  /**
   * Access to the widget API.
   */
  protected get api(): AngularWidget<W>['api'] {
    return this._agnosWidget.api;
  }

  /**
   * Access to the widget directives.
   */
  protected get directives(): AngularWidget<W>['directives'] {
    return this._agnosWidget.directives;
  }
}
