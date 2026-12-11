import { createContext, use, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentPropsWithRef, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode, Ref } from 'react';
import { createPortal } from 'react-dom';
import { createDropdown, type DropdownRole } from '@design-factory/core/components/dropdown';
import { resolveOverlayContainer } from '@design-factory/core/services/overlayContainer';
import { typePlacementArray } from '@design-factory/core/services/positioning';
import clsx from 'clsx';
import { DfButton, type DfButtonRender, type DfButtonVisualProps } from '../button/button';
import { chevronDown, chevronUp, DfIcon } from '../icon/index';
import { renderAnchor } from '../utils/render-anchor';
import { useDirective, useMergedRefs, useWidget } from '../utils/use-widget';
import './dropdown.scss';

export type DfDropdownPlacement =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'top-start'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-end'
  | 'left-start'
  | 'left-end'
  | 'right-start'
  | 'right-end'
  | 'start'
  | 'end'
  | 'start-start'
  | 'start-end'
  | 'end-start'
  | 'end-end';

export type DfDropdownSize = 'sm' | 'md' | 'lg';

export interface DfDropdownProps {
  children: ReactNode;
  /** Open state in controlled mode. */
  open?: boolean;
  /** Initial open state in uncontrolled mode. Defaults to `false`. */
  defaultOpen?: boolean;
  /** Called when the dropdown requests a change to the open state. */
  onOpenChange?: (open: boolean) => void;
  /** Placements in preference order. Defaults to bottom-start, bottom-end, top-start, then top-end. */
  placement?: readonly DfDropdownPlacement[] | `${DfDropdownPlacement}${string}`;
  /** Size of menu items. Defaults to `md`. */
  size?: DfDropdownSize;
  /** Renders inline by default. Use `body` to render in the closest open dialog or in the document body. */
  container?: 'body' | null;
}

export type DfDropdownToggleProps = DfButtonVisualProps &
  Omit<
    ComponentPropsWithRef<'button'>,
    'aria-controls' | 'aria-expanded' | 'aria-haspopup' | 'dangerouslySetInnerHTML'
  > &
  ({ iconOnly?: false } | ({ iconOnly: true } & ({ 'aria-label': string } | { 'aria-labelledby': string })));

export interface DfDropdownMenuProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'aria-hidden' | 'aria-live' | 'aria-owns' | 'dangerouslySetInnerHTML' | 'id'
> {
  /** Ref to the menu host, including while the dropdown is closed. */
  ref?: Ref<HTMLElement>;
}

type DfDropdownItemButtonProps = Omit<ComponentPropsWithRef<'button'>, 'dangerouslySetInnerHTML'> & {
  href?: never;
  render?: never;
};

type DfDropdownItemLinkProps = Omit<
  ComponentPropsWithRef<'a'>,
  'aria-disabled' | 'dangerouslySetInnerHTML' | 'href' | 'type'
> & {
  /** Prevents activation and removes the link from the tab order without removing its destination. */
  disabled?: boolean;
  type?: never;
} & ({ href: string; render?: never } | { href?: never; render: DfButtonRender });

export type DfDropdownItemProps = (DfDropdownItemButtonProps | DfDropdownItemLinkProps) & {
  /** Shows the active style. Does not set an ARIA selection attribute. Defaults to `false`. */
  active?: boolean;
};

interface DropdownContextValue {
  widget: ReturnType<typeof createDropdown>;
  open: boolean;
  size: DfDropdownSize;
  container: DfDropdownProps['container'];
  anchor: HTMLButtonElement | null;
  setAnchor: (anchor: HTMLButtonElement | null) => void;
}

const DropdownContext = createContext<DropdownContextValue | null>(null);
const DropdownItemRoleContext = createContext<string | undefined>(undefined);

const itemRoles: Partial<Record<DropdownRole, 'menuitem' | 'option' | 'treeitem'>> = {
  menu: 'menuitem',
  listbox: 'option',
  tree: 'treeitem'
};

function getPopupRole(role: DfDropdownMenuProps['role']): DropdownRole | null {
  switch (role) {
    case 'menu':
    case 'listbox':
    case 'tree':
    case 'grid':
    case 'dialog':
      return role as DropdownRole;
    default:
      return null;
  }
}

function useDropdown() {
  const context = use(DropdownContext);
  if (!context) {
    throw new Error('Dropdown parts must be inside DfDropdown.');
  }
  return context;
}

export function DfDropdown({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  size = 'md',
  container = null,
  placement
}: DfDropdownProps): ReactNode {
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const control = useRef({ open, onOpenChange });
  useLayoutEffect(() => {
    control.current = { open, onOpenChange };
  }, [open, onOpenChange]);
  const position = typePlacementArray.normalizeValue(typeof placement === 'string' ? placement : placement?.slice());
  const props = {
    size,
    container,
    placement: Array.isArray(position) ? position : undefined
  };
  const [widget] = useState(() => {
    const instance = createDropdown({
      props: {
        ...props,
        opened: open ?? defaultOpen,
        onOpenedChange: (next) => {
          if (control.current.open !== undefined) {
            instance.patch({ opened: control.current.open });
          }
          control.current.onOpenChange?.(next);
        }
      }
    });
    return instance;
  });
  const state = useWidget(() => widget, open === undefined ? props : { ...props, opened: open });
  return (
    <DropdownContext value={{ widget, open: open ?? state.opened, size, container, anchor, setAnchor }}>
      {children}
    </DropdownContext>
  );
}

export function DfDropdownToggle({ iconOnly, className, children, ref, ...rest }: DfDropdownToggleProps): ReactNode {
  const { widget, open, setAnchor } = useDropdown();
  const anchorRef = useDirective(widget.directives.anchorDirective, undefined);
  const widgetRef = useMergedRefs<HTMLButtonElement>(anchorRef, setAnchor);
  const mergedRef = useMergedRefs(ref, widgetRef);

  return (
    <DfButton
      {...rest}
      ref={mergedRef}
      aria-expanded={open}
      className={clsx('df-dropdown-toggle', { 'df-show': open, 'df-btn-icononly': iconOnly }, className)}
    >
      {children}
      {!iconOnly && <DfIcon icon={open ? chevronUp : chevronDown} />}
    </DfButton>
  );
}

export function DfDropdownMenu({
  children,
  className,
  ref,
  role,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: DfDropdownMenuProps): ReactNode {
  const { widget, open, size, container, anchor } = useDropdown();
  const popupRole = getPopupRole(role);
  useLayoutEffect(() => {
    widget.patch({ role: popupRole });
    return () => widget.patch({ role: null });
  }, [widget, popupRole]);
  const hostRef = useDirective(widget.directives.dropdownDirective, undefined);
  const menuRef = useDirective(widget.directives.menuDirective, undefined);
  const mergedRef = useMergedRefs(ref, hostRef);
  const window = open && (
    <div
      ref={menuRef}
      role={popupRole ?? undefined}
      aria-label={popupRole ? label : undefined}
      aria-labelledby={popupRole ? labelledBy : undefined}
      className={clsx('df-dropdown df-show', { 'df-dropdown-sm': size === 'sm', 'df-dropdown-lg': size === 'lg' })}
    >
      <DropdownItemRoleContext value={popupRole ? itemRoles[popupRole] : undefined}>{children}</DropdownItemRoleContext>
    </div>
  );

  return (
    <div
      {...rest}
      ref={mergedRef}
      className={clsx('df-dropdown-host', className)}
      role={popupRole ? undefined : role}
      aria-label={popupRole ? undefined : label}
      aria-labelledby={popupRole ? undefined : labelledBy}
      aria-hidden={!open || undefined}
      aria-live="polite"
    >
      {container === 'body'
        ? anchor && createPortal(window, resolveOverlayContainer(anchor, anchor.ownerDocument.body))
        : window}
    </div>
  );
}

function blockActivation(event: MouseEvent<HTMLAnchorElement> | KeyboardEvent<HTMLAnchorElement>) {
  event.preventDefault();
  event.stopPropagation();
}

export function DfDropdownItem(props: DfDropdownItemProps): ReactNode {
  const defaultRole = use(DropdownItemRoleContext);
  const className = clsx('df-dropdown-item', props.active && 'df-active');
  if (props.href !== undefined || props.render !== undefined) {
    const { active: _active, disabled, href, render, ...rest } = props;
    function disableLink<T extends { onKeyDownCapture?: (event: KeyboardEvent<HTMLAnchorElement>) => void }>(link: T) {
      return disabled
        ? {
            ...link,
            'aria-disabled': true,
            tabIndex: -1,
            onClickCapture: blockActivation,
            onKeyDownCapture: (event: KeyboardEvent<HTMLAnchorElement>) => {
              if (['Enter', ' ', 'Spacebar'].includes(event.key)) {
                blockActivation(event);
              } else {
                link.onKeyDownCapture?.(event);
              }
            }
          }
        : link;
    }
    return render ? (
      renderAnchor(render, rest, {
        baseClassName: className,
        mapProps: (link) => ({ ...disableLink(link), role: link['role'] ?? defaultRole })
      })
    ) : (
      <a
        {...disableLink(rest)}
        href={href}
        className={clsx(className, rest.className)}
        role={rest.role ?? defaultRole}
      />
    );
  }

  const { active: _active, href: _href, render: _render, type = 'button', ...rest } = props;
  return <button {...rest} type={type} className={clsx(className, rest.className)} role={rest.role ?? defaultRole} />;
}
