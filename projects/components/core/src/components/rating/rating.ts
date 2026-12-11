import type { ReadableSignal } from '@amadeus-it-group/tansu';
import { batch, computed, readable, writable } from '@amadeus-it-group/tansu';
import type { ConfigValidator, Directive, PropsConfig, Widget, WidgetFactory } from '../../types';
import { INVALID_VALUE } from '../../types';
import { createAttributesDirective } from '../../utils/directive';
import { clamp, isNumber } from '../../utils/internal/checks';
import { noop } from '../../utils/func';
import { bindableProp, stateStores, writablesForProps } from '../../utils/stores';
import { typeBoolean, typeFunction, typeNumber, typeString } from '../../utils/writables';
import type { WidgetsCommonPropsAndState } from '../commonProps';
import { createWidgetFactory } from '../../utils/widget';

interface RatingCommonPropsAndState extends WidgetsCommonPropsAndState {
  /**
   * The current rating. Decimal values are preserved and rendered as partially filled stars.
   *
   * @defaultValue `0`
   */
  value: number;

  /**
   * The maximum rating that can be given.
   *
   * @defaultValue `5`
   */
  max: number;

  /**
   * If `true`, the rating is disabled.
   *
   * @defaultValue `false`
   */
  disabled: boolean;

  /**
   * If `true`, the rating can't be changed.
   *
   * @defaultValue `false`
   */
  readonly: boolean;

  /**
   * Define if the rating can be reset.
   *
   * If set to true, the user can 'unset' the rating value by clicking on the current rating value.
   *
   * @defaultValue `false`
   */
  resettable: boolean;

  /**
   * Allows setting a custom rating tabindex.
   * If the component is disabled, `tabindex` will still be set to `-1`.
   *
   * @defaultValue `0`
   */
  tabindex: number;

  /**
   * Accessible name used when no `aria-labelledby` value is provided.
   *
   * @defaultValue `'Rating'`
   */
  ariaLabel: string;

  /**
   * The aria labelled by
   *
   * @defaultValue `''`
   */
  ariaLabelledBy: string;
}

/**
 * Interface representing the properties for the Rating widget.
 */
export interface RatingProps extends RatingCommonPropsAndState {
  /**
   * Returns the value for the `aria-valuetext` attribute.
   *
   * @param value - Current rating value.
   * @param max - Maximum rating value.
   *
   * @defaultValue `(value, max) => `${value} out of ${max}``
   */
  ariaValueText: (value: number, max: number) => string;

  /**
   * An event emitted when the rating is changed.
   *
   * Event payload is equal to the newly selected rating.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onValueChange: (value: number) => void;

  /**
   * An event emitted when the user is hovering over a given rating.
   *
   * Event payload is equal to the rating being hovered over.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onHover: (value: number) => void;

  /**
   * An event emitted when the user stops hovering over a given rating.
   *
   * Event payload is equal to the rating of the last item being hovered over.
   *
   * @defaultValue
   * ```ts
   * () => {}
   * ```
   */
  onLeave: (value: number) => void;
}

/**
 * Interface representing directives for a rating component.
 */
export interface RatingDirectives {
  /**
   * A directive to be applied to the main container
   * This will handle the keydown, mouseleave, tabindex and aria attributes
   */
  containerDirective: Directive;

  /**
   * A directive to be applied on each star element
   */
  starDirective: Directive<number>;
}

/**
 * Represents the state of a rating component.
 */
export interface RatingState extends RatingCommonPropsAndState {
  /**
   * the aria value of the rating
   */
  ariaValueText: string;
  /**
   * the visible value of the rating (it changes when hovering over the rating even though the real value did not change)
   */
  visibleValue: number;
  /**
   * is the rating interactive i.e. listening to hover, click and keyboard events
   */
  interactive: boolean;
  /**
   * Fill percentage for each star, from 0 to 100.
   */
  stars: number[];
}

/**
 * Interface representing the API that can be performed on a rating component.
 */
export interface RatingApi {
  /**
   * Sets the rating value.
   *
   * @param value - Rating value
   */
  setValue(value: number): void;

  /**
   * Previews a rating value as hovered and triggers the onHover callback.
   *
   * @param value - Rating value to preview
   */
  hover(value: number): void;

  /**
   * Leave the rating, resetting the visible rating to the rating value and triggering the onLeave callback
   */
  leave(): void;
}

/**
 * Represents a Rating widget.
 */
export type RatingWidget = Widget<RatingProps, RatingState, RatingApi, RatingDirectives>;

const defaultConfig: RatingProps = {
  value: 0,
  tabindex: 0,
  max: 5,
  disabled: false,
  readonly: false,
  resettable: false,
  ariaValueText: (value: number, max: number) => `${value} out of ${max}`,
  onHover: noop,
  onLeave: noop,
  onValueChange: noop,
  className: '',
  ariaLabel: 'Rating',
  ariaLabelledBy: ''
};

/**
 * Returns a shallow copy of the default rating config.
 * @returns a copy of the default config
 */
export function getRatingDefaultConfig(): RatingProps {
  return { ...defaultConfig };
}

// TODO export normalize function in utils and test them.
const configValidator: ConfigValidator<RatingProps> = {
  value: typeNumber,
  tabindex: typeNumber,
  max: { normalizeValue: (value) => (isNumber(value) ? Math.max(0, Math.round(value)) : INVALID_VALUE) },
  disabled: typeBoolean,
  readonly: typeBoolean,
  resettable: typeBoolean,
  ariaValueText: typeFunction,
  onHover: typeFunction,
  onLeave: typeFunction,
  onValueChange: typeFunction,
  className: typeString,
  ariaLabel: typeString,
  ariaLabelledBy: typeString
};

/**
 * Create a RatingWidget with given config props
 * @param config - Optional rating configuration.
 * @returns a RatingWidget
 */
export const createRating: WidgetFactory<RatingWidget> = createWidgetFactory(
  'rating',
  (config?: PropsConfig<RatingProps>) => {
    const [
      {
        // dirty inputs that need adjustment:
        value$: _dirtyValue$,
        tabindex$: _dirtyTabindex$,

        ariaValueText$: _ariaValueText$,
        onHover$,
        onLeave$,
        onValueChange$,

        ...stateProps
      },
      patch
    ] = writablesForProps(defaultConfig, config, configValidator);

    const { readonly$, ...statePropsWithoutReadonly } = stateProps;
    const { ariaLabel$, ariaLabelledBy$, className$, disabled$, max$, resettable$ } = statePropsWithoutReadonly;

    // clean inputs adjustment to valid range
    const tabindex$ = computed(() => (disabled$() ? -1 : _dirtyTabindex$()));

    const adjustValue = (dirtyValue: number) => clamp(dirtyValue, max$(), 0);
    const value$ = bindableProp(_dirtyValue$, onValueChange$, adjustValue);

    // internal inputs
    const _hoveredValue$ = writable(0);
    const _setValue = (value: number) => {
      batch(() => {
        _hoveredValue$.set(0);
        value$.set(value);
      });
    };
    const updateValue = (update: (value: number) => number) => _setValue(update(value$()));

    // computed
    const interactive$ = computed(() => !disabled$() && !readonly$());
    const visibleValue$ = computed(() => {
      const hoveredValue = _hoveredValue$();
      return interactive$() && hoveredValue !== 0 ? hoveredValue : value$();
    });
    const ariaValueText$ = computed(() => _ariaValueText$()(visibleValue$(), max$()));
    const stars$ = computed(() => {
      const visibleValue = visibleValue$();
      return Array.from({ length: max$() }, (_v, index) => Math.round(clamp(visibleValue - index, 1, 0) * 100));
    });

    const widget: RatingWidget = {
      ...stateStores({
        ariaValueText$,
        interactive$,
        value$,
        readonly$,
        stars$,
        tabindex$,
        visibleValue$,
        ...statePropsWithoutReadonly
      }),
      patch,
      directives: {
        containerDirective: createAttributesDirective(() => ({
          events: {
            keydown: (event: KeyboardEvent) => {
              if (interactive$()) {
                const { key } = event;
                switch (key) {
                  case 'ArrowLeft':
                  case 'ArrowDown':
                    updateValue((value) => value - 1);
                    break;
                  case 'ArrowRight':
                  case 'ArrowUp':
                    updateValue((value) => value + 1);
                    break;
                  case 'Home':
                  case 'PageDown':
                    _setValue(0);
                    break;
                  case 'End':
                  case 'PageUp':
                    _setValue(max$());
                    break;
                  default:
                    return;
                }
                event.preventDefault();
              }
            },
            mouseleave: () => {
              if (interactive$()) {
                widget.api.leave();
              }
            }
          },
          attributes: {
            role: readable('slider'),
            class: className$,
            'aria-valuemin': readable(0),
            tabindex: tabindex$,
            'aria-valuemax': max$,
            'aria-valuenow': visibleValue$,
            'aria-valuetext': ariaValueText$,
            'aria-readonly': computed(() => (readonly$() && !disabled$() ? 'true' : undefined)),
            'aria-disabled': computed(() => (disabled$() ? 'true' : undefined)),
            'aria-label': ariaLabel$,
            'aria-labelledby': computed(() => ariaLabelledBy$() || undefined)
          }
        })),
        starDirective: createAttributesDirective((starIndex$: ReadableSignal<number>) => {
          return {
            events: {
              mouseenter: () => {
                const index = starIndex$() + 1;
                if (interactive$() && index > 0 && index <= max$()) {
                  _hoveredValue$.set(index);
                  onHover$()(index);
                }
              },
              click: () => {
                const index = starIndex$() + 1;
                if (interactive$() && index > 0 && index <= max$()) {
                  updateValue((value) => (value === index && resettable$() ? 0 : index));
                }
              }
            }
          };
        })
      },
      api: {
        setValue(value: number) {
          _setValue(value);
        },
        hover(value: number) {
          onHover$()(value);
          if (interactive$()) {
            _hoveredValue$.set(adjustValue(value));
          }
        },
        leave() {
          onLeave$()(visibleValue$());
          _hoveredValue$.set(0);
        }
      }
    };

    return widget;
  }
);
