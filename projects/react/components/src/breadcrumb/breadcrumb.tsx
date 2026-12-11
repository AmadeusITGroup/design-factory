import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useSyncExternalStore,
  type ComponentPropsWithRef,
  type ReactElement,
  type ReactNode
} from 'react';
import clsx from 'clsx';
import { arrowLeft, chevronRight } from '../icon/component-icons.gen';
import { DfIcon } from '../icon/icon';
import { renderAnchor } from '../utils/render-anchor';
import './breadcrumb.scss';

const smQuery = '(width >= 576px)';

function subscribeToBreakpoint(onChange: () => void) {
  const media = window.matchMedia(smQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function getSmUp() {
  return window.matchMedia(smQuery).matches;
}

function getServerSmUp() {
  return false;
}

const itemContext = createContext({ current: false, hidden: false, backArrow: false });

export interface DfBreadcrumbProps extends Omit<
  ComponentPropsWithRef<'nav'>,
  'aria-label' | 'dangerouslySetInnerHTML' | 'role'
> {
  /** Accessible name for the navigation landmark. */
  'aria-label': string;
  /** Ordered `DfBreadcrumbItem` elements. */
  children?: ReactNode;
}

export interface DfBreadcrumbItemProps extends Omit<
  ComponentPropsWithRef<'li'>,
  'aria-current' | 'dangerouslySetInnerHTML' | 'role'
> {
  /** A `DfBreadcrumbLink` for a navigable item, or content for the current page. */
  children?: ReactNode;
}

type BreadcrumbAnchorProps = Omit<ComponentPropsWithRef<'a'>, 'dangerouslySetInnerHTML' | 'href' | 'role'>;

/**
 * Element to render instead of a native `a`, for example a router link: `<Link to="/settings" />`.
 * The element must render an `a`. The function form gets the props to spread on the element.
 *
 * In the element form, class names are joined (including `NavLink` functions), styles are merged with
 * the breadcrumb link style taking precedence, breadcrumb link event handlers run first, and both refs
 * are set. For other props, the breadcrumb link value is used.
 */
export type DfBreadcrumbLinkRender = ReactElement | ((props: BreadcrumbAnchorProps) => ReactElement);

export type DfBreadcrumbLinkProps = BreadcrumbAnchorProps & {
  /** Link content. */
  children?: ReactNode;
} & ({ href?: string; render?: never } | { href?: never; render: DfBreadcrumbLinkRender });

/** Breadcrumb navigation landmark. */
export function DfBreadcrumb({ children, className, ...props }: DfBreadcrumbProps): ReactNode {
  const smUp = useSyncExternalStore(subscribeToBreakpoint, getSmUp, getServerSmUp);
  const items = Children.toArray(children).filter(
    (child): child is ReactElement => isValidElement(child) && child.type === DfBreadcrumbItem
  );
  const last = items.length - 1;

  return (
    <nav {...props} className={clsx('df-breadcrumb', className)}>
      <ul className="df-breadcrumb-list" role="list">
        {items.map((item, index) => (
          <itemContext.Provider
            key={item.key}
            value={{
              current: index === last,
              hidden: !smUp && index < last - 1,
              backArrow: !smUp && last > 1 && index === last - 1
            }}
          >
            {item}
          </itemContext.Provider>
        ))}
      </ul>
    </nav>
  );
}

/** An item in a breadcrumb trail. */
export function DfBreadcrumbItem({ children, className, ...props }: DfBreadcrumbItemProps): ReactNode {
  const { current, hidden } = useContext(itemContext);

  return (
    <li
      {...props}
      className={clsx('df-breadcrumb-item', hidden && 'df-hidden', className)}
      aria-current={current ? 'page' : undefined}
    >
      {children}
      {!current && <DfIcon className="df-breadcrumb-separator" icon={chevronRight} />}
    </li>
  );
}

/** A breadcrumb link with the decorative back arrow when applicable. */
export function DfBreadcrumbLink({ children, href, render, ...props }: DfBreadcrumbLinkProps): ReactNode {
  const { backArrow } = useContext(itemContext);
  const withBackArrow = (content: ReactNode) =>
    backArrow ? (
      <>
        <DfIcon className="df-breadcrumb-back-arrow" icon={arrowLeft} />
        {content}
      </>
    ) : (
      content
    );

  if (render !== undefined) {
    return renderAnchor(render, { ...props, children }, { mapChildren: withBackArrow });
  }

  return (
    <a {...props} href={href}>
      {withBackArrow(children)}
    </a>
  );
}
