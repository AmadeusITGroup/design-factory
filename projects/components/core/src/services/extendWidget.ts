import { batch, computed } from '@amadeus-it-group/tansu';
import { isStore, stateStores, writablesWithDefault } from '../utils/stores';
import type { ConfigValidator, PropsConfig, Widget, WidgetFactory, WidgetProps, WidgetState } from '../types';
import { FACTORY_WIDGET_NAME } from '../types';

/**
 * Type extending the original Widget props and state with ExtraProps
 *
 * @template W - The base widget type to be extended.
 * @template ExtraProps - Additional properties to be added to the widget.
 * @template ExtraDirectives - Additional directives to be added to the widget. Defaults to an empty object.
 */
export type ExtendWidgetProps<
  W extends Widget,
  ExtraProps extends object,
  ExtraDirectives extends object = object
> = Widget<
  WidgetProps<W> & ExtraProps,
  WidgetState<W> & ExtraProps,
  W['api'],
  ExtendWidgetInterfaces<W['directives'], ExtraDirectives>
>;

/**
 * Combines two interface types into a single type.
 *
 * @template Interfaces - The base interface type.
 * @template ExtraInterfaces - The additional interface type to extend the base interface.
 * @typedef {Interfaces & ExtraInterfaces} ExtendWidgetInterfaces - The resulting type that includes properties from both Interfaces and ExtraInterfaces.
 */
export type ExtendWidgetInterfaces<Interfaces, ExtraInterfaces> = Interfaces & ExtraInterfaces;

/**
 * Method to extend the original widget with extra props with validator
 *
 * @template W - The type of the widget.
 * @template ExtraProps - The type of the additional properties.
 * @template ExtraDirectives - The type of the additional directives (default is an empty object).
 *
 * @param factory - original widget factory
 * @param extraPropsDefaults - object containing default value for each extra prop
 * @param extraPropsConfig - object verifying the type of each extra prop
 * @param overrideDefaults - object overriding some default props of the widget to extend
 * @returns widget factory with the extra props
 */
export const extendWidgetProps = <W extends Widget, ExtraProps extends object, ExtraDirectives extends object = object>(
  factory: WidgetFactory<W>,
  extraPropsDefaults: ExtraProps,
  extraPropsConfig?: ConfigValidator<ExtraProps>,
  overrideDefaults?: Partial<WidgetProps<W>>
): WidgetFactory<ExtendWidgetProps<W, ExtraProps, ExtraDirectives>> => {
  const extendedFactory: WidgetFactory<ExtendWidgetProps<W, ExtraProps, ExtraDirectives>> = (propsConfig) => {
    const extraPropsWritables = writablesWithDefault(
      extraPropsDefaults,
      propsConfig as PropsConfig<ExtraProps>,
      extraPropsConfig
    );
    const propsConfigConfig = propsConfig?.config;
    const config = isStore(propsConfigConfig)
      ? computed(() => ({ ...overrideDefaults, ...propsConfigConfig() }))
      : { ...overrideDefaults, ...(propsConfigConfig ?? {}) };
    const widget = factory({ props: propsConfig?.props, config });
    return {
      ...widget,
      ...(stateStores({ ...widget.stores, ...extraPropsWritables }) as any),
      patch: (storesValues) =>
        batch(() => {
          let widgetProps: any;
          for (const [name, value] of Object.entries(storesValues ?? {})) {
            const extraPropsStore = (extraPropsWritables as any)[`${name}$`];
            if (extraPropsStore) {
              extraPropsStore.set(value);
            } else {
              if (!widgetProps) {
                widgetProps = {};
              }
              widgetProps[name] = value;
            }
          }
          if (widgetProps) {
            widget.patch(widgetProps);
          }
        })
    };
  };
  (extendedFactory as any)[FACTORY_WIDGET_NAME] = (factory as any)[FACTORY_WIDGET_NAME];
  return extendedFactory;
};
