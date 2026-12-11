import {
  Children,
  Fragment,
  cloneElement,
  createContext,
  createElement,
  isValidElement,
  use,
  useCallback,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref
} from 'react';
import clsx from 'clsx';
import type { DfButtonRender } from '../button/button';
import { CheckboxControl, CheckboxGroup, type DfCheckboxGroupProps, type DfCheckboxProps } from '../checkbox/checkbox';
import { RadioGroupControl, useRadioInput, type DfRadioGroupProps, type DfRadioProps } from '../radio/radio';
import { mergeRefs } from '../utils/refs';
import { disabledLinkProps, renderAnchor } from '../utils/render-anchor';
import './card.scss';

interface CardElementProps extends HTMLAttributes<HTMLElement> {
  ref?: Ref<HTMLElement>;
}

interface CardBorderProps {
  /** Hides the card border. Defaults to `false`. */
  borderless?: boolean;
}

/** Presentational card. Native HTML attributes and the ref apply to the card. */
export interface DfCardProps extends CardElementProps, CardBorderProps {}

/** Card that renders a native button. */
export interface DfCardButtonProps extends ComponentPropsWithRef<'button'>, CardBorderProps {
  /** Defaults to `'button'`. */
  type?: 'button' | 'submit' | 'reset';
}

/** Card that renders a native anchor or a router link that renders an anchor. */
export type DfCardLinkProps = Omit<ComponentPropsWithRef<'a'>, 'href' | 'type'> &
  CardBorderProps & {
    /** Keeps the link URL but blocks activation and removes the link from the tab order. Defaults to `false`. */
    disabled?: boolean;
  } & ({ href: string; render?: never } | { href?: never; render: DfButtonRender });

/** A padded section that supplies the default accessible name for a choice card. */
export interface DfCardHeaderProps extends CardElementProps {
  /** Generated when omitted. */
  id?: string;
}

/** Supporting title content. */
export type DfCardSubtitleProps = CardElementProps;

/** A padded section that supplies the default description for a choice card. */
export interface DfCardBodyProps extends CardElementProps {
  /** Generated when omitted. */
  id?: string;
}

/** Supporting text, typically in the card body. */
export type DfCardCaptionProps = CardElementProps;

/** Independent buttons or links in a presentational card. */
export type DfCardActionsProps = CardElementProps;

/** Responsive layout that joins cards starting at the `sm` breakpoint. */
export type DfCardGroupProps = CardElementProps;

export type DfCardMediaProps<TElement extends keyof HTMLElementTagNameMap = 'img'> = {
  /** The native element to render. Defaults to `'img'`. */
  as?: TElement;
  /** Insets the media and rounds its corners. Defaults to `false`. */
  withPadding?: boolean;
} & ComponentPropsWithRef<NoInfer<TElement>>;

/** `className`, `style` and data attributes apply to the wrapper. Native input attributes and the ref apply to the input. */
export interface DfCardCheckboxProps
  extends Omit<DfCheckboxProps, 'dangerouslySetInnerHTML' | 'indeterminate' | 'size'>, CardBorderProps {
  /** Inherits from the group when omitted. Cards with no header always hide the indicator. */
  hideCheckboxButton?: boolean;
}

/** Groups independently selected checkbox cards. The ref points to the group container. */
export interface DfCardCheckboxGroupProps extends Omit<DfCheckboxGroupProps, 'ref'> {
  ref?: Ref<HTMLElement>;
  /** Hides indicators unless a card overrides it. Defaults to `false`. */
  hideCheckboxButton?: boolean;
}

/** `className`, `style` and data attributes apply to the wrapper. Native input attributes and the ref apply to the input. */
export interface DfCardRadioProps<TValue = unknown> extends DfRadioProps<TValue>, CardBorderProps {
  /** Inherits from the group when omitted. Cards with no header always hide the indicator. */
  hideRadioButton?: boolean;
}

/** Groups mutually exclusive radio cards. The ref exposes the radio group focus handle. */
export interface DfCardRadioGroupProps<TValue = unknown> extends Omit<DfRadioGroupProps<TValue>, 'size'> {
  /** Hides indicators unless a card overrides it. Defaults to `false`. */
  hideRadioButton?: boolean;
}

export function DfCard({ className, borderless, ...props }: DfCardProps): ReactNode {
  return createElement('df-card', {
    ...props,
    className: clsx('df-card', borderless && 'df-card-borderless', className)
  });
}

export function DfCardButton({ className, type = 'button', borderless, ...props }: DfCardButtonProps): ReactNode {
  return (
    <button
      {...props}
      type={type}
      className={clsx('df-card df-card-button', borderless && 'df-card-borderless', className)}
    />
  );
}

export function DfCardLink({ className, borderless, href, render, disabled, ...props }: DfCardLinkProps): ReactNode {
  const baseClassName = clsx('df-card df-card-button df-card-link', borderless && 'df-card-borderless');
  if (render) {
    return renderAnchor(
      render,
      { ...props, className },
      {
        baseClassName,
        mapProps: (anchorProps) => disabledLinkProps(disabled, anchorProps)
      }
    );
  }
  return <a {...disabledLinkProps(disabled, { ...props, href, className: clsx(baseClassName, className) })} />;
}

function cardElement(tag: string, { className, ...props }: CardElementProps): ReactElement {
  return createElement(tag, { ...props, className: clsx(tag, className) });
}

export function DfCardHeader({ id, ...props }: DfCardHeaderProps): ReactNode {
  const generatedId = useId();
  return cardElement('df-card-header', { ...props, id: id ?? generatedId });
}

export function DfCardSubtitle(props: DfCardSubtitleProps): ReactNode {
  return cardElement('df-card-subtitle', props);
}

export function DfCardBody({ id, ...props }: DfCardBodyProps): ReactNode {
  const generatedId = useId();
  return cardElement('df-card-body', { ...props, id: id ?? generatedId });
}

export function DfCardCaption(props: DfCardCaptionProps): ReactNode {
  return cardElement('df-card-caption', props);
}

export function DfCardActions(props: DfCardActionsProps): ReactNode {
  return cardElement('df-card-actions', props);
}

export function DfCardGroup(props: DfCardGroupProps): ReactNode {
  return cardElement('df-card-group', props);
}

export function DfCardMedia<TElement extends keyof HTMLElementTagNameMap = 'img'>({
  as,
  withPadding,
  className,
  ...props
}: DfCardMediaProps<TElement>): ReactNode {
  return createElement(as ?? 'img', {
    ...props,
    className: clsx('df-card-media', withPadding && 'df-card-media-padded', className)
  });
}

const CheckboxIndicatorContext = createContext(false);
const RadioIndicatorContext = createContext(false);

type ChoiceInputProps = ComponentPropsWithRef<'input'>;

function ChoiceCard({
  variant,
  input,
  checked,
  hideIndicator,
  borderless,
  className,
  style,
  children,
  labelledBy
}: CardElementProps &
  CardBorderProps & {
    variant: 'checkbox' | 'radio';
    input: ChoiceInputProps;
    checked: boolean;
    hideIndicator: boolean;
    labelledBy?: string;
  }) {
  const id = useId();
  const wrapperAttributes: Record<string, unknown> = {};
  const inputAttributes: ChoiceInputProps = { ...input };
  for (const key of Object.keys(inputAttributes)) {
    if (key.startsWith('data-')) {
      const dataKey = key as keyof ChoiceInputProps;
      wrapperAttributes[key] = inputAttributes[dataKey];
      delete inputAttributes[dataKey];
    }
  }

  let headerId: string | undefined;
  let bodyId: string | undefined;
  function project(nodes: ReactNode): ReactNode {
    return Children.map(nodes, (node) => {
      if (!isValidElement<{ id?: string; children?: ReactNode }>(node)) return node;
      if (node.type === DfCardHeader && headerId === undefined) {
        headerId = node.props.id ?? `${id}-header`;
        return cloneElement(node, {
          id: headerId,
          children: (
            <>
              <input {...inputAttributes} />
              {node.props.children}
            </>
          )
        });
      }
      if (node.type === DfCardBody && bodyId === undefined) {
        bodyId = node.props.id ?? `${id}-body`;
        return cloneElement(node, { id: bodyId });
      }
      if (node.type === Fragment || typeof node.type === 'string') {
        if (node.props.children != null) return cloneElement(node, { children: project(node.props.children) });
      }
      return node;
    });
  }
  // Find projected sections before creating the input so its ARIA attributes are present during server rendering.
  function findSection(nodes: ReactNode, section: typeof DfCardHeader): ReactElement<{ id?: string }> | undefined {
    for (const node of Children.toArray(nodes)) {
      if (!isValidElement<{ id?: string; children?: ReactNode }>(node)) continue;
      if (node.type === section) return node;
      if (node.type === Fragment || typeof node.type === 'string') {
        const nested = findSection(node.props.children, section);
        if (nested) return nested;
      }
    }
    return undefined;
  }
  const header = findSection(children, DfCardHeader);
  const body = findSection(children, DfCardBody);
  inputAttributes['aria-labelledby'] =
    labelledBy ||
    [input['aria-labelledby'], header && (header.props.id ?? `${id}-header`)].filter(Boolean).join(' ') ||
    undefined;
  inputAttributes['aria-describedby'] =
    [body && (body.props.id ?? `${id}-body`), input['aria-describedby']].filter(Boolean).join(' ') || undefined;
  const tag = `df-card-${variant}`;
  return createElement(
    tag,
    {
      ...wrapperAttributes,
      className: clsx(
        tag,
        checked && 'df-card-selected',
        input.disabled && 'df-card-disabled',
        (!header || hideIndicator) && 'df-card-hide-indicator',
        className
      ),
      style,
      'aria-disabled': input.disabled ? 'true' : undefined
    },
    !header && <input {...inputAttributes} />,
    <DfCard borderless={borderless}>{project(children)}</DfCard>,
    <label
      className="df-card-choice-hit-area"
      htmlFor={input.id}
      aria-hidden="true"
      onMouseDown={(event) => event.preventDefault()}
    />
  );
}

export function DfCardCheckbox({
  borderless,
  hideCheckboxButton,
  className,
  style,
  children,
  ref,
  checked,
  defaultChecked,
  onCheckedChange,
  ...props
}: DfCardCheckboxProps): ReactNode {
  const groupHide = use(CheckboxIndicatorContext);
  const [uncontrolled, setUncontrolled] = useState(() => defaultChecked ?? false);
  const inputRef = useRef<HTMLInputElement>(null);
  const refs = useMemo(() => mergeRefs(inputRef, ref), [ref]);
  const changeChecked = useCallback(
    (next: boolean) => {
      if (checked === undefined) setUncontrolled(next);
      onCheckedChange?.(next);
    },
    [checked, onCheckedChange]
  );
  useLayoutEffect(() => {
    const input = inputRef.current;
    const owner = input?.form;
    if (checked !== undefined || !input || !owner) return;
    let frame: number | undefined;
    const reset = () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setUncontrolled(input.checked));
    };
    owner.addEventListener('reset', reset);
    return () => {
      owner.removeEventListener('reset', reset);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [checked, props.form, children]);
  return (
    <CheckboxControl
      {...props}
      ref={refs}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={changeChecked}
      renderInput={(input) => (
        <ChoiceCard
          variant="checkbox"
          input={input}
          labelledBy={props['aria-labelledby']}
          checked={checked ?? uncontrolled}
          hideIndicator={hideCheckboxButton ?? groupHide}
          borderless={borderless}
          className={className}
          style={style}
        >
          {children}
        </ChoiceCard>
      )}
    />
  );
}

export function DfCardCheckboxGroup({ hideCheckboxButton = false, ...props }: DfCardCheckboxGroupProps): ReactNode {
  return (
    <CheckboxIndicatorContext value={hideCheckboxButton}>
      <CheckboxGroup {...props} card />
    </CheckboxIndicatorContext>
  );
}

export function DfCardRadio<TValue>({
  value,
  disabled = false,
  id,
  className,
  style,
  children,
  borderless,
  hideRadioButton,
  ...props
}: DfCardRadioProps<TValue>): ReactNode {
  const groupHide = use(RadioIndicatorContext);
  const input = useRadioInput(value, disabled, id);
  return (
    <ChoiceCard
      variant="radio"
      input={{ ...props, ...input }}
      labelledBy={props['aria-labelledby']}
      checked={input.checked}
      hideIndicator={hideRadioButton ?? groupHide}
      borderless={borderless}
      className={className}
      style={style}
    >
      {children}
    </ChoiceCard>
  );
}

export function DfCardRadioGroup<TValue>({
  hideRadioButton = false,
  ...props
}: DfCardRadioGroupProps<TValue>): ReactNode {
  return (
    <RadioIndicatorContext value={hideRadioButton}>
      <RadioGroupControl props={props} card />
    </RadioIndicatorContext>
  );
}
