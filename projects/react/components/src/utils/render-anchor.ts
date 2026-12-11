import {
  cloneElement,
  type ComponentPropsWithRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  type Ref
} from 'react';
import clsx from 'clsx';
import { mergeRefs } from './refs';

type RenderProps = Record<string, unknown>;
type Handler = (...args: unknown[]) => unknown;

export function disabledLinkProps<T extends RenderProps>(disabled: boolean | undefined, props: T): T {
  if (!disabled) {
    return props;
  }

  const existingKeyDownCapture = props['onKeyDownCapture'] as Handler | undefined;
  return {
    ...props,
    'aria-disabled': 'true',
    tabIndex: -1,
    onClickCapture: (event: { preventDefault(): void; stopPropagation(): void }) => {
      event.preventDefault();
      event.stopPropagation();
    },
    onKeyDownCapture: (event: { key: string; preventDefault(): void; stopPropagation(): void }) => {
      if (['Enter', ' ', 'Spacebar'].includes(event.key)) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      existingKeyDownCapture?.(event);
    }
  };
}

function definedProps(props: object): RenderProps {
  return Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined));
}

function chainHandlers(first: Handler | undefined, second: Handler | undefined): Handler | undefined {
  if (!first) {
    return second;
  }
  if (!second) {
    return first;
  }

  return (...args: Parameters<Handler>) => {
    first(...args);
    second(...args);
  };
}

export function renderAnchor<T extends ComponentPropsWithRef<'a'>>(
  render: ReactElement | ((props: T) => ReactElement),
  props: T,
  {
    baseClassName,
    mapChildren = (children: ReactNode) => children,
    mapProps = (props: RenderProps) => props
  }: {
    baseClassName?: string;
    mapChildren?: (children: ReactNode) => ReactNode;
    mapProps?: (props: RenderProps) => RenderProps;
  } = {}
): ReactElement {
  const { className, style, ref, children } = props;
  const defined = definedProps(props);

  if (typeof render === 'function') {
    return render(
      mapProps({
        ...defined,
        ...(baseClassName === undefined ? {} : { className: clsx(baseClassName, className) }),
        children: mapChildren(children)
      }) as T
    );
  }

  const elementProps = render.props as RenderProps;
  const mergedProps: RenderProps = { ...elementProps, ...defined };

  for (const key of new Set([...Object.keys(elementProps), ...Object.keys(defined)])) {
    if (key.startsWith('on')) {
      const handler = defined[key] as Handler | undefined;
      const elementHandler = elementProps[key] as Handler | undefined;
      if (handler || elementHandler) {
        mergedProps[key] = chainHandlers(handler, elementHandler);
      }
    }
  }

  const elementClassName = elementProps['className'];
  if (baseClassName !== undefined || className !== undefined || elementClassName !== undefined) {
    mergedProps['className'] =
      typeof elementClassName === 'function'
        ? (state: unknown) =>
            clsx(baseClassName, className, (elementClassName as (value: unknown) => string | undefined)(state))
        : clsx(baseClassName, className, elementClassName as string | undefined);
  }

  const elementStyle = elementProps['style'];
  if (baseClassName !== undefined || style !== undefined || elementStyle !== undefined) {
    mergedProps['style'] =
      typeof elementStyle === 'function'
        ? (state: unknown) => ({
            ...((elementStyle as (value: unknown) => CSSProperties | undefined)(state) ?? {}),
            ...style
          })
        : { ...(elementStyle as CSSProperties | undefined), ...style };
  }

  mergedProps['children'] = mapChildren(children !== undefined ? children : (elementProps['children'] as ReactNode));
  mergedProps['ref'] = mergeRefs(elementProps['ref'] as Ref<HTMLAnchorElement> | undefined, ref);

  return cloneElement(render, mapProps(mergedProps));
}
