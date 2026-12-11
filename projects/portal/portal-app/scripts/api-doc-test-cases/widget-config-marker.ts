// Mimics `@design-factory/angular/internals`: a config is detected by the
// `provideDfComponentConfig`/`injectDfComponentConfig` marker, NOT by filename — so
// this fixture is deliberately not named `*.config.ts`.
export const provideDfComponentConfig =
  <T>(key: string) =>
  (config?: Partial<T>) => ({ provide: key, useValue: config });
export const injectDfComponentConfig =
  <T>(key: string) =>
  (): Partial<T> =>
    ({ [key]: undefined }) as Partial<T>;

interface WidgetProps {
  /**
   * Whether the widget animates.
   * @defaultValue `true`
   */
  animated: boolean;
  /** Accessible label for the widget. */
  ariaLabel: string;
  /**
   * Not part of the public config.
   * @internal
   */
  internalFlag: boolean;
  /** Not picked into the config. */
  unused: number;
}

/**
 * Configuration options supported by {@link provideWidgetConfig}.
 */
export type WidgetConfig = Pick<WidgetProps, 'animated' | 'ariaLabel' | 'internalFlag'>;

export const WIDGET_CONFIG_KEY = 'widget' as const;

/**
 * Provides the widget configuration.
 *
 * @example
 * ```ts
 * @Component({
 *   providers: [provideWidgetConfig({ animated: false })]
 * })
 * export class MyComponent {}
 * ```
 *
 * @param config - Partial configuration to apply.
 */
export const provideWidgetConfig = provideDfComponentConfig<WidgetConfig>(WIDGET_CONFIG_KEY);

/**
 * Injects the widget configuration.
 */
export const injectWidgetConfig = injectDfComponentConfig<WidgetConfig>(WIDGET_CONFIG_KEY);

/**
 * Internal helper — must be hidden.
 * @internal
 */
export const internalWidgetHelper = () => 'secret';
