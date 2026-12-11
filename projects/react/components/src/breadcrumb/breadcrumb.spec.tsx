import { createRef, type ComponentPropsWithRef } from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfBreadcrumb, DfBreadcrumbItem, DfBreadcrumbLink } from './breadcrumb';

// @ts-expect-error The navigation landmark needs an accessible name.
const unnamedBreadcrumb = <DfBreadcrumb />;
void unnamedBreadcrumb;

// @ts-expect-error `href` and `render` are exclusive.
const conflictingLink = <DfBreadcrumbLink href="/a" render={<a href="/b" />} />;
void conflictingLink;

type FakeNavLinkProps = Omit<ComponentPropsWithRef<'a'>, 'className' | 'href'> & {
  to: string;
  className?: (state: { isActive: boolean }) => string;
};

function FakeNavLink({ to, className, onClick, ...props }: FakeNavLinkProps) {
  return (
    <a
      {...props}
      href={to}
      className={className?.({ isActive: true })}
      onClick={(event) => {
        onClick?.(event);
        event.preventDefault();
      }}
    />
  );
}

describe('Breadcrumb', () => {
  afterEach(cleanup);

  it('forwards native props and refs on the navigation, item and link', () => {
    const breadcrumbRef = createRef<HTMLElement>();
    const itemRef = createRef<HTMLLIElement>();
    const linkRef = createRef<HTMLAnchorElement>();

    const { getByText, getByLabelText } = render(
      <DfBreadcrumb aria-label="Account" ref={breadcrumbRef} id="account-trail" className="navigation">
        <DfBreadcrumbItem ref={itemRef} data-testid="parent">
          <DfBreadcrumbLink href="/account" ref={linkRef} target="_blank">
            Account settings
          </DfBreadcrumbLink>
        </DfBreadcrumbItem>
        <DfBreadcrumbItem>Profile</DfBreadcrumbItem>
      </DfBreadcrumb>
    );

    expect(breadcrumbRef.current).toBe(getByLabelText('Account'));
    expect(breadcrumbRef.current?.id).toBe('account-trail');
    expect(breadcrumbRef.current?.classList.contains('navigation')).toBe(true);
    expect(itemRef.current?.getAttribute('data-testid')).toBe('parent');
    expect(itemRef.current?.contains(linkRef.current)).toBe(true);
    expect(linkRef.current).toBe(getByText('Account settings'));
    expect(linkRef.current?.getAttribute('href')).toBe('/account');
    expect(linkRef.current?.target).toBe('_blank');
    expect(getByText('Profile')).toBeTruthy();
  });

  it('passes native click events to the link handler', () => {
    const onClick = vi.fn((event) => event.preventDefault());
    const { getByText } = render(
      <DfBreadcrumb aria-label="Breadcrumb">
        <DfBreadcrumbItem>
          <DfBreadcrumbLink href="/account" onClick={onClick}>
            Account settings
          </DfBreadcrumbLink>
        </DfBreadcrumbItem>
      </DfBreadcrumb>
    );

    fireEvent.click(getByText('Account settings'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('merges breadcrumb props with a render element', () => {
    const breadcrumbRef = createRef<HTMLAnchorElement>();
    const routerRef = createRef<HTMLAnchorElement>();
    const className = vi.fn(({ isActive }: { isActive: boolean }) => (isActive ? 'active' : 'inactive'));
    const order: string[] = [];
    const { getByRole } = render(
      <DfBreadcrumbLink
        ref={breadcrumbRef}
        className="breadcrumb-link"
        style={{ color: 'red' }}
        onClick={() => order.push('breadcrumb')}
        render={
          <FakeNavLink
            ref={routerRef}
            to="/account"
            className={className}
            style={{ color: 'blue', marginTop: '4px' }}
            onClick={() => order.push('router')}
          >
            Original content
          </FakeNavLink>
        }
      >
        Account
      </DfBreadcrumbLink>
    );
    const link = getByRole('link', { name: 'Account' });

    expect(link.getAttribute('href')).toBe('/account');
    expect(link.className).toBe('breadcrumb-link active');
    expect(className).toHaveBeenCalledWith({ isActive: true });
    expect(link.style.color).toBe('red');
    expect(link.style.marginTop).toBe('4px');
    expect(breadcrumbRef.current).toBe(link);
    expect(routerRef.current).toBe(link);
    fireEvent.click(link);
    expect(order).toEqual(['breadcrumb', 'router']);
  });

  it('keeps the render element children when no breadcrumb children are provided', () => {
    const { getByRole } = render(<DfBreadcrumbLink render={<a href="/account">Account</a>} />);
    expect(getByRole('link', { name: 'Account' }).getAttribute('href')).toBe('/account');
  });

  it('passes link props and children to the render function', () => {
    const ref = createRef<HTMLAnchorElement>();
    const onClick = vi.fn((event) => event.preventDefault());
    const { getByRole } = render(
      <DfBreadcrumbLink
        ref={ref}
        className="custom"
        target="_blank"
        onClick={onClick}
        render={(props) => <a {...props} href="/account" />}
      >
        Account
      </DfBreadcrumbLink>
    );
    const link = getByRole('link', { name: 'Account' });

    expect(link.getAttribute('href')).toBe('/account');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.className).toBe('custom');
    expect(ref.current).toBe(link);
    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledOnce();
  });
});
