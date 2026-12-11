import { asWritable, computed, type ReadableSignal } from '@amadeus-it-group/tansu';
import type { FactoryProvider } from '@angular/core';
import { InjectionToken, Injector, Optional, SkipSelf, inject, runInInjectionContext } from '@angular/core';
import type { Partial2Levels, WidgetsConfigStore } from '@design-factory/core/config';
import { createWidgetsConfig } from '@design-factory/core/config';
import type { Widget, WidgetFactory, WidgetProps } from '@design-factory/core/types';
import { FACTORY_WIDGET_NAME } from '@design-factory/core/types';
import type { AngularWidget } from './types';
import { toAngularWritableSignal } from './utils/stores';
import { callWidgetFactoryWithConfig } from './utils/widget';

type AdaptParentConfig<Config> = (config: Partial2Levels<Config>) => Partial2Levels<Config>;
type InjectWidgetsConfig<Config> = (config?: Partial2Levels<Config>) => WidgetsConfigStore<Config>;
type GenericConfig = Record<string, Record<string, unknown>>;

const WIDGETS_CONFIG_INJECTION_TOKEN = new InjectionToken<WidgetsConfigStore<GenericConfig>>('widgetsConfig', {
  providedIn: 'root',
  factory: () => createWidgetsConfig()
});

/**
 * Creates a provider of widgets default configuration that inherits from any widgets default configuration already defined at an upper level
 * in the Angular dependency injection system. It contains its own set of widgets configuration properties that override the same properties form
 * the parent configuration.
 *
 * @remarks
 * The configuration is computed from the parent configuration in two steps:
 * - first step: the parent configuration is transformed by the adaptParentConfig function (if specified).
 * If adaptParentConfig is not specified, this step is skipped.
 * - second step: the configuration from step 1 is merged (2-levels deep) with the own$ store. The own$ store initially contains
 * an empty object (i.e. no property from the parent is overridden). It can be changed by calling set on the store returned by
 * {@link injectWidgetsConfig}.
 *
 * @param adaptParentConfig - optional function that receives a 2-levels copy of the widgets default configuration
 * defined at an upper level in the Angular dependency injection system (or an empty object if there is none) and returns the widgets
 * default configuration to be used.
 * It is called only if the configuration is needed, and was not yet computed for the current value of the parent configuration.
 * It is called in a tansu reactive context, so it can use any tansu store and will be called again if those stores change.
 * It is also called in an Angular injection context, so it can call the Angular inject function to get and use dependencies from the
 * Angular dependency injection system.
 *
 * @returns DI provider to be included a list of `providers` (for example at a component level or
 * any other level of the Angular dependency injection system)
 *
 * @example
 * ```typescript
 * @Component({
 *   // ...
 *   providers: [
 *     provideWidgetsConfig((parentConfig) => {
 *       // first step configuration: transforms the parent configuration
 *       parentConfig.rating = parentConfig.rating ?? {};
 *       parentConfig.rating.className = `${parentConfig.rating.className ?? ''} my-rating-extra-class`
 *       return parentConfig;
 *     })
 *   ]
 * })
 * class MyComponent {
 *   widgetsConfig = injectWidgetsConfig();
 *   constructor() {
 *     this.widgetsConfig.set({
 *       // second step configuration: overrides the parent configuration
 *       rating: {
 *         slotStar: MyCustomSlotStar
 *       }
 *     });
 *   }
 *   // ...
 * }
 * ```
 */
const provideWidgetsConfig = (adaptParentConfig?: AdaptParentConfig<GenericConfig>): FactoryProvider => ({
  provide: WIDGETS_CONFIG_INJECTION_TOKEN,
  useFactory: (parent: WidgetsConfigStore<GenericConfig> | null) => {
    if (adaptParentConfig) {
      const injector = inject(Injector);
      const originalAdaptParentConfig = adaptParentConfig;
      adaptParentConfig = (value) => runInInjectionContext(injector, () => originalAdaptParentConfig(value));
    }
    return createWidgetsConfig(parent ?? undefined, adaptParentConfig);
  },
  deps: [[new SkipSelf(), new Optional(), WIDGETS_CONFIG_INJECTION_TOKEN]]
});

/**
 * Returns the widgets default configuration store that was provided in the current injection context.
 * Throws if the no widgets default configuration store was provided.
 *
 * @param defaultConfig - values to set as soon as the config is injected
 * @remarks
 * This function must be called from an injection context, such as a constructor, a factory function, a field initializer or
 * a function used with {@link https://angular.io/api/core/runInInjectionContext | runInInjectionContext}.
 *
 * @returns the widgets default configuration store.
 */
const injectWidgetsConfig: InjectWidgetsConfig<GenericConfig> = (defaultConfig?: Partial2Levels<GenericConfig>) => {
  const widgetsConfig = inject(WIDGETS_CONFIG_INJECTION_TOKEN);
  if (defaultConfig) {
    widgetsConfig.set(defaultConfig);
  }
  return widgetsConfig;
};

/**
 * Injects the configuration for a specific widget.
 *
 * @template T - The type of the widget configuration to be injected.
 * @param widgetName - The name of the widget whose configuration is to be injected.
 * @returns A `ReadableSignal` that provides a partial configuration of the specified widget or `undefined` if the configuration is not available.
 */
export const injectWidgetConfig = <T>(widgetName: string): ReadableSignal<Partial<T> | undefined> => {
  const widgetsConfig = inject(WIDGETS_CONFIG_INJECTION_TOKEN, { optional: true });
  return computed(() => widgetsConfig?.()[widgetName] as Partial<T> | undefined);
};

/**
 * Creates and initializes a widget using the provided factory and configuration options.
 *
 * The resulting widget can be easily hooked into the lifecycle of an Angular component through `AgnosWidgetDirective`.
 *
 * @template W - The type of the widget.
 * @param factory - The factory function to create the widget.
 * @param options - The options for creating the widget.
 * @param options.defaultConfig - The default configuration for the widget.
 * @param options.events - The event handlers for the widget.
 * @returns The initialized widget.
 */
export const callWidgetFactory = <W extends Widget>(
  factory: WidgetFactory<W>,
  options?: {
    defaultConfig?: Partial<WidgetProps<W>> | ReadableSignal<Partial<WidgetProps<W>> | undefined>;
    events?: Partial<Pick<WidgetProps<W>, keyof WidgetProps<W> & `on${string}`>>;
  }
): AngularWidget<W> =>
  callWidgetFactoryWithConfig(factory, {
    widgetConfig: factory[FACTORY_WIDGET_NAME] ? (injectWidgetConfig(factory[FACTORY_WIDGET_NAME]) as any) : undefined,
    defaultConfig: options?.defaultConfig,
    events: options?.events
  });

/**
 * Utility to provide configuration for a specific DF component.
 *
 * @example
 * ```typescript
 * export const provideDfCollapseConfig = provideDfComponentConfig<DfCollapseConfig>(COLLAPSE_CONFIG_KEY);
 * ```
 *
 * @param componentKey the key of the component in the global configuration
 * @returns the component config provider
 */
export const provideDfComponentConfig = <T>(componentKey: string) => {
  return (config?: Partial<T> | ((prevConfig: Partial<T>) => Partial<T>)) => {
    const typedProvideWidgetsConfig = provideWidgetsConfig as (
      adaptParentConfig?: (parentConfig: { [componentKey]?: Partial<T> }) => { [componentKey]?: Partial<T> }
    ) => FactoryProvider;
    return typedProvideWidgetsConfig((prevConfig) => ({
      ...prevConfig,
      [componentKey]: {
        ...(prevConfig?.[componentKey] ?? {}),
        ...(typeof config === 'function' ? config(prevConfig?.[componentKey] ?? {}) : (config ?? {}))
      }
    }));
  };
};

/**
 * Utility to inject writable configuration for a specific DF component.
 *
 * @example
 * ```typescript
 * export const injectDfCollapseConfig = injectDfComponentConfig<DfCollapseConfig>(COLLAPSE_CONFIG_KEY);
 * ```
 *
 * @param componentKey the key of the component in the global configuration
 * @returns the inject function that returns the writable component configuration
 */
export const injectDfComponentConfig =
  <T>(componentKey: string) =>
  () => {
    const widgetsConfigStore = injectWidgetsConfig() as WidgetsConfigStore<{ [componentKey]?: Partial<T> }>;
    const componentConfigStore = asWritable(
      computed(() => widgetsConfigStore.own$()[componentKey] ?? {}) as ReadableSignal<Partial<T>>,
      (newConfig: Partial<T>) => {
        widgetsConfigStore.own$.update((currentConfig) => ({ ...currentConfig, [componentKey]: newConfig }));
      }
    );
    return toAngularWritableSignal(componentConfigStore);
  };
