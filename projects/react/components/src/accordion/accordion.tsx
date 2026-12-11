import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useEffectEvent,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type ReactNode
} from 'react';
import clsx from 'clsx';
import { type DfAccordionConfig, useDfAccordionConfig } from './accordion.config';
import { DfIcon, chevronDown } from '../icon';
import { DfIconButton } from '../button';
import { useCollapse } from '../utils/use-collapse';
import './accordion.scss';

/** Heading level of the item headers. */
export type DfAccordionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
/** Size of a `DfAccordion`. */
export type DfAccordionSize = 'sm' | 'md' | 'lg';
/** Position of the chevron in the item header. */
export type DfAccordionArrowPosition = 'start' | 'end';
/** Addon before the item title. */
export type DfAccordionAddon = 'none' | 'icon' | 'number';
/** Layout of the item subtitle. */
export type DfAccordionSubtitleType = 'none' | 'inline' | 'block';

/** Properties shared by `DfAccordion` and `DfAccordionSelectable`. */
export interface DfAccordionBaseProps extends DfAccordionConfig {
  /** Required. Heading level of the item headers. */
  itemHeadingLevel: DfAccordionHeadingLevel;
  /**
   * Remove the body of collapsed items from the DOM. An item `destroyOnHide` overrides it.
   * @defaultValue `true`
   */
  itemDestroyOnHide?: boolean;
  /** @defaultValue `'md'` */
  size?: DfAccordionSize;
  /** @defaultValue `'end'` */
  arrowPosition?: DfAccordionArrowPosition;
  /** @defaultValue `'none'` */
  addon?: DfAccordionAddon;
  /** @defaultValue `'none'` */
  subtitleType?: DfAccordionSubtitleType;
  /**
   * Show a separator between items.
   * @defaultValue `false`
   */
  separator?: boolean;
  /** Called after an item expand transition. */
  onItemShown?: (itemId: string) => void;
  /** Called after an item collapse transition. */
  onItemHidden?: (itemId: string) => void;
}

export interface DfAccordionProps
  extends DfAccordionBaseProps, Omit<ComponentPropsWithRef<'div'>, 'dangerouslySetInnerHTML'> {
  /**
   * Only one item can be expanded at a time.
   * @defaultValue `false`
   */
  closeOthers?: boolean;
  /** `DfAccordionItem` or `DfAccordionItemInteractive` elements. */
  children?: ReactNode;
}

/** Properties shared by all accordion items. */
export interface DfAccordionItemBaseProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'title' | 'children' | 'dangerouslySetInnerHTML'
> {
  /** Item id. The DOM ids of the header button and body derive from it. Default: generated with `useId`. */
  id?: string;
  /** Required. Item title, rendered in the header. */
  title: ReactNode;
  /** Item body. */
  children?: ReactNode;
  /** Secondary text in the header. */
  subtitle?: ReactNode;
  /** Icon class names, used when the accordion `addon` is `'icon'`. */
  iconClass?: string;
  /** Number text, used when the accordion `addon` is `'number'`. */
  number?: string;
  /** @defaultValue `false` */
  disabled?: boolean;
  /** Remove the body from the DOM when the item is collapsed. Default: the accordion `itemDestroyOnHide`. */
  destroyOnHide?: boolean;
  /** Called after the expand transition. */
  onShown?: () => void;
  /** Called after the collapse transition. */
  onHidden?: () => void;
}

export interface DfAccordionItemProps extends DfAccordionItemBaseProps {
  /** Controlled expanded state. */
  expanded?: boolean;
  /** @defaultValue `false` */
  defaultExpanded?: boolean;
  /** Called when the user or `closeOthers` changes the expanded state. */
  onExpandedChange?: (expanded: boolean) => void;
}

export interface DfAccordionItemInteractiveProps extends DfAccordionItemProps {
  /** Interactive content of the header, for example a toggle or a button. A separate chevron button toggles the item. */
  interactiveSection?: ReactNode;
}

export interface DfAccordionSelectableProps
  extends
    DfAccordionBaseProps,
    Omit<ComponentPropsWithRef<'div'>, 'role' | 'defaultValue' | 'dangerouslySetInnerHTML'> {
  /** Controlled selected value. The item with this value is expanded. */
  value?: string;
  /** Initial selected value. */
  defaultValue?: string;
  /** Called when the user selects an item. */
  onValueChange?: (value: string) => void;
  /** Name of the radio inputs. Default: generated with `useId`. */
  name?: string;
  /**
   * Disable all items.
   * @defaultValue `false`
   */
  disabled?: boolean;
  /** `DfAccordionItemSelectable` elements. */
  children?: ReactNode;
}

export interface DfAccordionItemSelectableProps extends DfAccordionItemBaseProps {
  /** Required. Value selected in the parent `DfAccordionSelectable` when the user selects this item. */
  value: string;
  /** Content between the header and the body, visible when the item is collapsed. */
  subsection?: ReactNode;
  /** Subtitle layout of this item. Default: the accordion `subtitleType`. */
  subtitleType?: DfAccordionSubtitleType;
}

interface AccordionContextValue
  extends
    Required<Omit<DfAccordionBaseProps, 'onItemShown' | 'onItemHidden'>>,
    Pick<DfAccordionBaseProps, 'onItemShown' | 'onItemHidden'> {
  register: (id: string, expanded: boolean, collapse: () => void) => () => void;
  value?: string;
  name?: string;
  disabled?: boolean;
  select?: (value: string) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function AccordionRoot({
  itemHeadingLevel,
  itemDestroyOnHide = true,
  size = 'md',
  arrowPosition = 'end',
  addon = 'none',
  subtitleType = 'none',
  separator = false,
  animated,
  ariaToggleButtonLabel,
  onItemShown,
  onItemHidden,
  closeOthers = false,
  children,
  className,
  value,
  name,
  disabled,
  select,
  ...rest
}: DfAccordionProps & Pick<AccordionContextValue, 'value' | 'name' | 'disabled' | 'select'>) {
  const config = useDfAccordionConfig({ animated, ariaToggleButtonLabel });
  const items = useRef(new Map<string, { expanded: boolean; collapse: () => void }>());
  const register = useCallback(
    (id: string, expanded: boolean, collapse: () => void) => {
      if (expanded && closeOthers) {
        for (const [otherId, item] of items.current) {
          if (otherId !== id && item.expanded) item.collapse();
        }
      }
      items.current.set(id, { expanded, collapse });
      return () => {
        items.current.delete(id);
      };
    },
    [closeOthers]
  );
  const context = useMemo(
    () => ({
      itemHeadingLevel,
      itemDestroyOnHide,
      size,
      arrowPosition,
      addon,
      subtitleType,
      separator,
      ...config,
      onItemShown,
      onItemHidden,
      register,
      value,
      name,
      disabled,
      select
    }),
    [
      itemHeadingLevel,
      itemDestroyOnHide,
      size,
      arrowPosition,
      addon,
      subtitleType,
      separator,
      config.animated,
      config.ariaToggleButtonLabel,
      onItemShown,
      onItemHidden,
      register,
      value,
      name,
      disabled,
      select
    ]
  );
  return (
    <AccordionContext.Provider value={context}>
      <div
        {...rest}
        role={select ? 'radiogroup' : 'region'}
        className={clsx(
          'df-accordion',
          select && 'df-accordion-selectable',
          size !== 'md' && `df-accordion-${size}`,
          separator && 'df-accordion-separator',
          className
        )}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

/** Group of collapsible items. Renders a `div` with the `df-accordion` class. */
export function DfAccordion(props: DfAccordionProps): ReactNode {
  return <AccordionRoot {...props} />;
}

/** Accordion item. The whole header is the toggle button. */
export function DfAccordionItem(props: DfAccordionItemProps): ReactNode {
  return <AccordionItem {...props} variant="default" />;
}

/** Accordion item with interactive header content and a separate chevron toggle button. */
export function DfAccordionItemInteractive(props: DfAccordionItemInteractiveProps): ReactNode {
  return <AccordionItem {...props} variant="interactive" />;
}

/** Single-selection accordion. Renders a `radiogroup`. Only the selected item is expanded. */
export function DfAccordionSelectable({
  value,
  defaultValue = '',
  onValueChange,
  name,
  disabled = false,
  ...rest
}: DfAccordionSelectableProps): ReactNode {
  const generatedName = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const select = useCallback(
    (next: string) => {
      if (value === undefined) setInternalValue(next);
      onValueChange?.(next);
    },
    [value, onValueChange]
  );
  return (
    <AccordionRoot
      {...rest}
      value={value ?? internalValue}
      name={name ?? generatedName}
      disabled={disabled}
      select={select}
    />
  );
}

/** Selectable accordion item. Its header contains a radio input. */
export function DfAccordionItemSelectable(props: DfAccordionItemSelectableProps): ReactNode {
  return <AccordionItem {...props} variant="selectable" />;
}

function AccordionItem({
  variant,
  id: providedId,
  title,
  children,
  subtitle,
  iconClass,
  number,
  disabled = false,
  destroyOnHide,
  onShown,
  onHidden,
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  interactiveSection,
  value,
  subsection,
  subtitleType,
  className,
  ...rest
}: DfAccordionItemInteractiveProps &
  Partial<Pick<DfAccordionItemSelectableProps, 'value' | 'subsection' | 'subtitleType'>> & {
    variant: 'default' | 'interactive' | 'selectable';
  }) {
  const context = useContext(AccordionContext);
  if (!context) throw new Error('Accordion items must be inside an accordion.');
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const selectable = variant === 'selectable';
  const interactive = variant === 'interactive';
  const isExpanded = selectable ? context.value === value : (expanded ?? internalExpanded);
  const isDisabled = disabled || (selectable && context.disabled);
  const collapse = useEffectEvent(() => {
    if (expanded === undefined) setInternalExpanded(false);
    onExpandedChange?.(false);
  });
  useLayoutEffect(() => context.register(id, isExpanded, () => collapse()), [context.register, id, isExpanded]);
  const transition = useCollapse(isExpanded, context.animated);
  const previousExpanded = useRef(isExpanded);
  const pending = useRef(false);
  useEffect(() => {
    if (previousExpanded.current !== isExpanded) {
      previousExpanded.current = isExpanded;
      pending.current = true;
    }
    if (pending.current && transition.className === (isExpanded ? 'df-collapse-show' : 'df-collapse-hide')) {
      pending.current = false;
      if (isExpanded) {
        onShown?.();
        context.onItemShown?.(id);
      } else {
        onHidden?.();
        context.onItemHidden?.(id);
      }
    }
  }, [isExpanded, transition.className, onShown, onHidden, context.onItemShown, context.onItemHidden, id]);
  const toggle = () => {
    if (isDisabled) return;
    if (expanded === undefined) setInternalExpanded(!isExpanded);
    onExpandedChange?.(!isExpanded);
  };
  const toggleProps = {
    id: `${id}-toggle`,
    'aria-expanded': isExpanded,
    'aria-disabled': !!isDisabled,
    'aria-controls': `${id}-body-container`,
    disabled: !!isDisabled,
    onClick: toggle
  };
  const addon =
    context.addon === 'icon' && iconClass ? (
      <span className={`${iconClass} df-accordion-icon`} />
    ) : context.addon === 'number' && number ? (
      <span className="df-accordion-number">{number}.</span>
    ) : null;
  const layout = subtitleType ?? context.subtitleType;
  const titleContent = (
    <>
      {addon}
      {layout !== 'none' && subtitle ? (
        <>
          <div className={`df-accordion-title-${layout}`}>{title}</div>
          <div className={`df-accordion-subtitle-${layout}`}>{subtitle}</div>
        </>
      ) : (
        title
      )}
    </>
  );
  const chevron = (
    <DfIcon
      className={clsx('df-accordion-chevron', context.arrowPosition === 'start' && 'df-accordion-toggle-left')}
      icon={chevronDown}
    />
  );
  const toggleButton = (
    <DfIconButton
      {...toggleProps}
      appearance="text"
      transparent
      icon={chevronDown}
      aria-label={context.ariaToggleButtonLabel}
      className={clsx(
        'df-accordion-toggle',
        `df-accordion-toggle-${context.arrowPosition === 'start' ? 'left' : 'right'}`,
        !isExpanded && 'df-collapsed'
      )}
    />
  );
  return (
    <div {...rest} id={id} className={clsx('df-accordion-item', className)}>
      {interactive ? (
        <div
          className={clsx('df-accordion-header df-accordion-interactive-header', isDisabled && 'df-disabled')}
          aria-disabled={isDisabled ? true : undefined}
        >
          {context.arrowPosition === 'start' && toggleButton}
          <div className="df-accordion-interactive-content">
            <div className="df-accordion-interactive-inner">
              {addon}
              <div
                role="heading"
                aria-level={context.itemHeadingLevel}
                className={clsx(layout === 'block' && subtitle && 'df-accordion-title-block')}
              >
                {title}
              </div>
              {layout === 'block' && subtitle && <div className="df-accordion-subtitle-block">{subtitle}</div>}
            </div>
            {interactiveSection}
          </div>
          {context.arrowPosition === 'end' && toggleButton}
        </div>
      ) : (
        <div className="df-accordion-header" role="heading" aria-level={context.itemHeadingLevel}>
          {selectable ? (
            <label
              className={clsx('df-accordion-button', !isExpanded && 'df-collapsed', isDisabled && 'df-disabled')}
              htmlFor={`${id}-input`}
              id={`${id}-toggle`}
            >
              <div className="df-accordion-title-container">
                <input
                  type="radio"
                  className="df-accordion-radio-input"
                  name={context.name}
                  value={value}
                  checked={isExpanded}
                  disabled={!!isDisabled}
                  id={`${id}-input`}
                  onChange={() => context.select?.(value!)}
                />
                {layout === 'block' && subtitle ? (
                  <div className="df-accordion-title-block-wrapper">{titleContent}</div>
                ) : (
                  titleContent
                )}
              </div>
              {subsection}
            </label>
          ) : (
            <button
              {...toggleProps}
              className={clsx('df-accordion-button', !isExpanded && 'df-collapsed')}
              type="button"
            >
              {context.arrowPosition === 'start' && chevron}
              <div className="df-accordion-button-content">{titleContent}</div>
              {context.arrowPosition === 'end' && chevron}
            </button>
          )}
        </div>
      )}
      {(isExpanded || !transition.hidden || !(destroyOnHide ?? context.itemDestroyOnHide)) && (
        <div
          ref={transition.ref}
          id={`${id}-body-container`}
          aria-labelledby={`${id}-toggle`}
          role="region"
          className={clsx('df-accordion-collapse', transition.className)}
        >
          <div className="df-accordion-body">{children}</div>
        </div>
      )}
    </div>
  );
}
