import { createRef } from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfButton } from '../button';
import { DfButtonGroup } from '../buttongroup';
import { DfDropdown, DfDropdownItem, DfDropdownMenu, DfDropdownToggle, type DfDropdownProps } from './index';

afterEach(cleanup);

function Dropdown(props: Omit<DfDropdownProps, 'children'>) {
  return (
    <DfDropdown {...props}>
      <DfDropdownToggle>Toggle</DfDropdownToggle>
      <DfDropdownMenu>
        <DfDropdownItem>Item</DfDropdownItem>
      </DfDropdownMenu>
    </DfDropdown>
  );
}

describe('DfDropdown', () => {
  it('uses defaultOpen only initially and reports uncontrolled changes', () => {
    const onOpenChange = vi.fn();
    const { getByText, queryByText, rerender } = render(<Dropdown defaultOpen onOpenChange={onOpenChange} />);
    expect(getByText('Item')).toBeInTheDocument();
    expect(onOpenChange).not.toHaveBeenCalled();
    fireEvent.click(getByText('Toggle'));
    expect(queryByText('Item')).not.toBeInTheDocument();
    rerender(<Dropdown defaultOpen onOpenChange={onOpenChange} />);
    expect(queryByText('Item')).not.toBeInTheDocument();
    fireEvent.click(getByText('Toggle'));
    expect(getByText('Item')).toBeInTheDocument();
    expect(onOpenChange.mock.calls).toEqual([[false], [true]]);
  });

  it('reports requests without changing controlled open state and uses the latest callback', () => {
    const first = vi.fn();
    const latest = vi.fn();
    const { getByText, queryByText, rerender } = render(<Dropdown open={false} onOpenChange={first} />);
    fireEvent.click(getByText('Toggle'));
    expect(first).toHaveBeenCalledExactlyOnceWith(true);
    expect(queryByText('Item')).not.toBeInTheDocument();
    rerender(<Dropdown open onOpenChange={latest} />);
    expect(getByText('Item')).toBeInTheDocument();
    fireEvent.click(getByText('Toggle'));
    expect(latest).toHaveBeenCalledExactlyOnceWith(false);
    expect(getByText('Item')).toBeInTheDocument();
  });

  it('forwards refs and native attributes, keeping the menu host mounted when closed', () => {
    const toggle = createRef<HTMLButtonElement>();
    const menu = createRef<HTMLElement>();
    const button = createRef<HTMLButtonElement>();
    const link = createRef<HTMLAnchorElement>();
    const click = vi.fn();
    const { getByText, getByTestId, unmount } = render(
      <DfDropdown>
        <DfDropdownToggle ref={toggle} title="Open commands">
          Toggle
        </DfDropdownToggle>
        <DfDropdownMenu ref={menu} data-testid="host" role="menu" aria-label="Commands">
          <DfDropdownItem ref={button} onClick={click}>
            Item
          </DfDropdownItem>
          <DfDropdownItem ref={link} render={<a href="#target" />}>
            Link
          </DfDropdownItem>
        </DfDropdownMenu>
      </DfDropdown>
    );
    const host = getByTestId('host');
    expect(menu.current).toBe(host);
    expect(toggle.current).toHaveAttribute('title', 'Open commands');
    fireEvent.click(toggle.current!);
    expect(host).not.toHaveAttribute('aria-label');
    expect(button.current?.parentElement).toHaveAttribute('aria-label', 'Commands');
    expect(button.current).toBe(getByText('Item'));
    expect(link.current).toBe(getByText('Link'));
    expect(link.current).toHaveAttribute('href', '#target');
    fireEvent.click(getByText('Item'));
    expect(click).toHaveBeenCalledTimes(1);
    expect(menu.current).toBe(host);
    expect(button.current).toBeNull();
    unmount();
    expect(menu.current).toBeNull();
    expect(toggle.current).toBeNull();
  });

  it.each([false, true])('connects split-button parts with the menu inside the group: %s', (insideGroup) => {
    const menu = (
      <DfDropdownMenu>
        <DfDropdownItem>Save as draft</DfDropdownItem>
      </DfDropdownMenu>
    );
    const onOpenChange = vi.fn();
    const { getByLabelText, getByText } = render(
      <DfDropdown defaultOpen onOpenChange={onOpenChange}>
        <DfButtonGroup>
          <DfButton>Save</DfButton>
          <DfDropdownToggle aria-label="More save options" />
          {insideGroup && menu}
        </DfButtonGroup>
        {!insideGroup && menu}
      </DfDropdown>
    );
    expect(getByText('Save as draft')).toBeInTheDocument();
    fireEvent.click(getByLabelText('More save options'));
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  });
});
