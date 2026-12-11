import { use, type ComponentPropsWithRef, type ReactElement, type ReactNode, type Ref, type SVGProps } from 'react';
import clsx from 'clsx';
import { normalizeIconSvg } from '../icon/icon-svg';
import { disabledLinkProps, renderAnchor } from '../utils/render-anchor';
import { buttonClasses } from './button-classes';
import { ButtonGroupContext } from './button-group-context';
import './button.scss';
import '../icon/icon.scss';

/** Semantic variant of the button. */
export type DfButtonVariant = 'primary' | 'neutral' | 'danger';

/** Visual appearance of the button. */
export type DfButtonAppearance = 'solid' | 'outline' | 'text';

/** Size of the button. */
export type DfButtonSize = 'sm' | 'md' | 'lg';

/** Visual properties of the button. Other components with the button look can reuse them, as Angular reuses `ɵDfButtonVisual`. */
export interface DfButtonVisualProps {
  /** @defaultValue `'primary'` */
  variant?: DfButtonVariant;
  /** @defaultValue `'solid'` */
  appearance?: DfButtonAppearance;
  /** @defaultValue `'md'` */
  size?: DfButtonSize;
  /**
   * Makes `outline` and `text` buttons transparent. No effect on `solid` buttons.
   * @defaultValue `false`
   */
  transparent?: boolean;
  /**
   * Styles the button for inverse surfaces.
   * @defaultValue `false`
   */
  mirror?: boolean;
}

/**
 * Element to render instead of a native `a`, for example a router link: `<Link to="/settings" />`.
 * The element must render an `a`. The function form gets the props to spread on the element.
 *
 * The button props are merged into the element props: `className` values are joined (including `NavLink` functions),
 * `style` objects are merged with the button style taking precedence, button event handlers run first, and both refs
 * are set. For other props, the button value is used.
 */
export type DfButtonRender =
  ReactElement | ((props: Omit<ComponentPropsWithRef<'a'>, 'href' | 'type'>) => ReactElement);

/** Renders a native `button`. */
type DfButtonNativeProps = ComponentPropsWithRef<'button'> & {
  href?: never;
  render?: never;
  /** @defaultValue `'button'` */
  type?: 'button' | 'submit' | 'reset';
};

/** Renders a native `a` when `href` is set, or the `render` element. */
type DfButtonLinkProps = Omit<ComponentPropsWithRef<'a'>, 'href' | 'type'> & {
  /**
   * Sets `aria-disabled="true"` and `tabindex="-1"`, and blocks click, `Enter` and `Space` activation.
   * The `href` stays on the link.
   * @defaultValue `false`
   */
  disabled?: boolean;
  type?: never;
} & ({ href: string; render?: never } | { href?: never; render: DfButtonRender });

export type DfButtonProps = DfButtonVisualProps & (DfButtonNativeProps | DfButtonLinkProps);

export type DfIconButtonProps = DfButtonVisualProps &
  (DfButtonNativeProps | DfButtonLinkProps) & {
    /** A decorative SVG element, as for `DfIcon`. Omit it when you use icon font classes in `className`. */
    icon?: ReactElement<SVGProps<SVGSVGElement>, 'svg'>;
    /** Not supported: the icon-only button has no content. */
    children?: never;
  } & ({ 'aria-label': string } | { 'aria-labelledby': string });

/** Design Factory button. Renders a native `button`, a native `a` when `href` is set, or the `render` element. */
export function DfButton(props: DfButtonProps): ReactNode {
  return <Button props={props} />;
}

/** Design Factory icon-only button. Renders a native `button`, a native `a` when `href` is set, or the `render` element. */
export function DfIconButton(props: DfIconButtonProps): ReactNode {
  return <Button props={props} iconOnly />;
}

type RuntimeProps = Record<string, unknown>;

function Button({
  props,
  iconOnly = false
}: {
  props: DfButtonProps | DfIconButtonProps;
  iconOnly?: boolean;
}): ReactNode {
  const group = use(ButtonGroupContext);
  const {
    variant = 'primary',
    appearance,
    size = 'md',
    transparent = false,
    mirror = false,
    className,
    style,
    children,
    disabled,
    href,
    render,
    type,
    ref,
    icon,
    ...nativeProps
  } = props as DfButtonProps & { icon?: ReactElement<SVGProps<SVGSVGElement>, 'svg'> };
  const content = iconOnly ? (icon ? normalizeIconSvg(icon) : null) : children;
  const dfClasses = buttonClasses({
    variant: group ? 'primary' : variant,
    appearance: (appearance === 'text' || !appearance ? group?.appearance : undefined) ?? appearance ?? 'solid',
    size: group?.size ?? size,
    transparent: !group && transparent,
    mirror: group?.mirror ?? mirror,
    iconOnly,
    hasIcon: Boolean(icon)
  });
  const allClasses = clsx(dfClasses, className);
  const domProps = nativeProps as RuntimeProps;

  if (!href && !render) {
    return (
      <button
        {...domProps}
        className={allClasses}
        style={style}
        ref={ref as Ref<HTMLButtonElement> | undefined}
        type={type ?? 'button'}
        disabled={disabled}
      >
        {content}
      </button>
    );
  }

  if (render) {
    return renderAnchor(
      render,
      { ...domProps, className, style, children: content, ref },
      { baseClassName: dfClasses, mapProps: (props) => disabledLinkProps(disabled, props) }
    );
  }

  const anchorProps = disabledLinkProps(disabled, {
    ...domProps,
    href,
    className: allClasses,
    style,
    children: content
  });
  return <a {...anchorProps} ref={ref} />;
}
