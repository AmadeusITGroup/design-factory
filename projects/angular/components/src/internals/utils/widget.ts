import { computed, type ReadableSignal } from '@amadeus-it-group/tansu';
import type { Widget, WidgetFactory, WidgetProps } from '@design-factory/core/types';
import { toReadableStore } from '@design-factory/core/utils/stores';
import type { AngularWidget } from '../types';
import { toAngularSignal } from './stores';

/**
 * Call a widget factory using provided configs.
 *
 * The resulting widget can be easily hooked into the lifecycle of an Angular component through {@link BaseWidgetDirective}.
 *
 * @param factory - the widget factory to call
 * @param options - the options
 * @param options.defaultConfig - the default config of the widget
 * @param options.widgetConfig - the config of the widget, overriding the defaultConfig
 * @param options.events - the events of the widget
 * @returns the widget
 */
export const callWidgetFactoryWithConfig = <W extends Widget>(
  factory: WidgetFactory<W>,
  options?: {
    defaultConfig?: Partial<WidgetProps<W>> | ReadableSignal<Partial<WidgetProps<W>> | undefined>;
    widgetConfig?: null | undefined | ReadableSignal<Partial<WidgetProps<W>> | undefined>;
    events?: Partial<Pick<WidgetProps<W>, keyof WidgetProps<W> & `on${string}`>>;
  }
): AngularWidget<W> => {
  const { defaultConfig, widgetConfig, events: eventsProp } = options ?? {};

  const defaultConfig$ = toReadableStore(defaultConfig);
  const widget = factory({
    config: computed(() => ({
      ...defaultConfig$(),
      ...widgetConfig?.(),
      ...(eventsProp as Partial<WidgetProps<W>>)
    })),
    props: {}
  });

  const res = {
    patch: widget.patch,
    directives: widget.directives,
    api: widget.api,
    state: Object.fromEntries(
      Object.entries<ReadableSignal<unknown>>(widget.stores as any).map(([key, val]) => [
        key.slice(0, -1),
        toAngularSignal(val)
      ])
    )
  };

  return res as AngularWidget<W>;
};
