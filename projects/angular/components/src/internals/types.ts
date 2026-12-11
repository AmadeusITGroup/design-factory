import type { Widget, WidgetState } from '@design-factory/core/types';
import type { Signal } from '@angular/core';

/**
 * Represents the state of an Angular widget, where each key in the widget's state
 * is mapped to a Signal of the corresponding state value.
 *
 * @template W - The type of the widget.
 */
export type AngularState<W extends Widget> = { [key in keyof WidgetState<W>]: Signal<WidgetState<W>[key]> };

/**
 * Represents an Angular widget that extends a base widget type.
 *
 * @template W - The type of the base widget.
 */
export interface AngularWidget<W extends Widget> extends Pick<W, 'api' | 'directives' | 'patch'> {
  /**
   * The state of the widget. Each property of the state is exposed through an Angular {@link https://angular.dev/api/core/Signal | Signal}
   */
  state: AngularState<W>;
}
