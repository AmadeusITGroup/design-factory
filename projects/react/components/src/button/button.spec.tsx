import { createRef, type ComponentPropsWithRef, type CSSProperties } from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfButton, DfIconButton } from './button';

afterEach(cleanup);

type LinkState = { isActive: boolean };

type FakeNavLinkProps = Omit<ComponentPropsWithRef<'a'>, 'className' | 'href' | 'style'> & {
  to: string;
  className?: string | ((state: LinkState) => string | undefined);
  style?: CSSProperties | ((state: LinkState) => CSSProperties | undefined);
};

function FakeNavLink({ to, className, style, onClick, ...props }: FakeNavLinkProps) {
  const state = { isActive: true };
  const renderedClassName = typeof className === 'function' ? className(state) : className;
  const renderedStyle = typeof style === 'function' ? style(state) : style;

  return (
    <a
      {...props}
      href={to}
      className={renderedClassName}
      style={renderedStyle}
      onClick={(event) => {
        if (!event.defaultPrevented) {
          onClick?.(event);
        }
        event.preventDefault();
      }}
    />
  );
}

const typeCases = [
  // @ts-expect-error `href` and `render` are exclusive.
  <DfButton href="/a" render={<a href="/b" />} />,
  // @ts-expect-error Native anchor links do not accept `type`.
  <DfButton href="/a" type="button" />,
  // @ts-expect-error Rendered links do not accept `type`.
  <DfButton render={<a href="/a" />} type="submit" />,
  // @ts-expect-error Icon-only buttons need an accessible name.
  <DfIconButton />,
  // @ts-expect-error Icon-only buttons do not accept children.
  <DfIconButton aria-label="Close">Close</DfIconButton>
];
void typeCases;

const renderArgumentTypeCase = (
  <DfButton
    render={(props) => {
      // @ts-expect-error Render props cannot set an anchor MIME type.
      const unsupportedType: never = props.type;
      void unsupportedType;
      return <a {...props} href="/profile" />;
    }}
  />
);
void renderArgumentTypeCase;

describe('DfButton', () => {
  it('renders a native button by default and forwards attributes and ref', () => {
    const ref = createRef<HTMLButtonElement>();
    const { getByRole } = render(
      <DfButton ref={ref} id="save-button" data-source="unit">
        Save
      </DfButton>
    );
    const button = getByRole('button', { name: 'Save' });

    expect(button.getAttribute('type')).toBe('button');
    expect(button.getAttribute('id')).toBe('save-button');
    expect(button.getAttribute('data-source')).toBe('unit');
    expect(ref.current).toBe(button);
  });

  it('forwards the native submit type and attributes', () => {
    const { getByRole } = render(
      <DfButton type="submit" name="save" disabled>
        Submit
      </DfButton>
    );
    const button = getByRole('button', { name: 'Submit' }) as HTMLButtonElement;

    expect(button.type).toBe('submit');
    expect(button.name).toBe('save');
    expect(button.disabled).toBe(true);
  });

  it('renders an href as an anchor without button-only attributes and forwards ref', () => {
    const ref = createRef<HTMLAnchorElement>();
    const { getByRole } = render(
      <DfButton href="/destination" ref={ref} target="_blank">
        Destination
      </DfButton>
    );
    const link = getByRole('link', { name: 'Destination' });

    expect(link.getAttribute('href')).toBe('/destination');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.hasAttribute('type')).toBe(false);
    expect(link.hasAttribute('disabled')).toBe(false);
    expect(ref.current).toBe(link);
  });

  it('merges render-element classes, styles, handlers, refs, and children', () => {
    const elementRef = createRef<HTMLAnchorElement>();
    const buttonRef = createRef<HTMLAnchorElement>();
    const className = vi.fn(({ isActive }: LinkState) => (isActive ? 'active' : 'inactive'));
    const style = vi.fn(({ isActive }: LinkState) => ({
      color: isActive ? 'blue' : 'gray',
      backgroundColor: 'black'
    }));
    const order: string[] = [];
    const elementClick = vi.fn(() => order.push('element'));
    const buttonClick = vi.fn(() => order.push('button'));
    const { getByRole } = render(
      <>
        <DfButton
          ref={buttonRef}
          render={
            <FakeNavLink
              ref={elementRef}
              to="/inbox"
              className={className}
              style={style}
              onClick={elementClick}
              aria-label="Element label"
            >
              Element child
            </FakeNavLink>
          }
          className="button-class"
          style={{ color: 'red', marginTop: '4px' }}
          onClick={buttonClick}
          aria-label="Button label"
        >
          Button child
        </DfButton>
        <DfButton render={<a href="/element">Element child</a>} />
      </>
    );
    const link = getByRole('link', { name: 'Button label' }) as HTMLAnchorElement;

    expect(link.className).toBe('df-btn df-btn-solid df-btn-primary button-class active');
    expect(className).toHaveBeenCalledWith({ isActive: true });
    expect(style).toHaveBeenCalledWith({ isActive: true });
    expect(link.style.color).toBe('red');
    expect(link.style.backgroundColor).toBe('black');
    expect(link.style.marginTop).toBe('4px');
    expect(link.textContent).toBe('Button child');
    expect(buttonRef.current).toBe(link);
    expect(elementRef.current).toBe(link);

    fireEvent.click(link);
    expect(order).toEqual(['button', 'element']);
    expect(getByRole('link', { name: 'Element child' }).textContent).toBe('Element child');
  });

  it('passes computed anchor props to the render function', () => {
    const ref = createRef<HTMLAnchorElement>();
    const onClick = vi.fn();
    let received: ComponentPropsWithRef<'a'> | undefined;
    const { getByRole } = render(
      <DfButton
        render={(props) => {
          received = props;
          return <a href="/function" {...props} />;
        }}
        ref={ref}
        className="custom"
        style={{ color: 'red' }}
        aria-label="Function link"
        tabIndex={4}
        onClick={onClick}
      >
        Function child
      </DfButton>
    );
    const link = getByRole('link', { name: 'Function link' });

    expect(received?.className).toBe('df-btn df-btn-solid df-btn-primary custom');
    expect(received?.style).toEqual({ color: 'red' });
    expect(received?.ref).toBe(ref);
    expect(received?.tabIndex).toBe(4);
    expect(received?.onClick).toBe(onClick);
    expect(received?.children).toBe('Function child');
    expect(ref.current).toBe(link);
  });
});

describe('DfIconButton', () => {
  it('renders the supplied SVG and forwards the accessible name', () => {
    const { getByRole } = render(
      <DfIconButton
        aria-label="Search"
        icon={
          <svg data-testid="search-icon">
            <path d="M4 11h16v2H4z" />
          </svg>
        }
      />
    );
    const button = getByRole('button', { name: 'Search' });

    expect(button.getAttribute('aria-label')).toBe('Search');
    expect(button.querySelector('svg')).not.toBeNull();
  });
});
