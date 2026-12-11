import type { ReactNode } from 'react';
import { DfButton } from '@design-factory/react/button';
import { DfDropdownItem, type DfDropdownProps } from '@design-factory/react/dropdown';
import { DfSeparator } from '@design-factory/react/separator';

export function placement(params: URLSearchParams): DfDropdownProps['placement'] {
  return (params.get('placement') ?? 'bottom-start') as DfDropdownProps['placement'];
}

export function OpenControls({
  setOpen,
  styled = false,
  logical = false
}: {
  setOpen: (open: boolean) => void;
  styled?: boolean;
  logical?: boolean;
}) {
  const Button = styled ? DfButton : 'button';
  return (
    <div style={{ padding: 'var(--df-spacing-1)' }}>
      <Button
        id="btn-open"
        type="button"
        onClick={() => setOpen(true)}
        style={{ [logical ? 'marginInlineEnd' : 'marginRight']: 'var(--df-spacing-1)' }}
      >
        Open
      </Button>{' '}
      <Button id="btn-close" type="button" onClick={() => setOpen(false)}>
        Close
      </Button>
    </div>
  );
}

export function DemoItems({
  options = false,
  href = '/',
  disabledHref = '/',
  children = 'Button not active'
}: {
  options?: boolean;
  href?: string;
  disabledHref?: string;
  children?: ReactNode;
}) {
  return (
    <>
      <DfDropdownItem href={href} active aria-selected={options || undefined}>
        Link active
      </DfDropdownItem>
      <DfDropdownItem aria-selected={options ? false : undefined}>{children}</DfDropdownItem>
      <DfSeparator />
      <DfDropdownItem href={disabledHref} disabled aria-selected={options ? false : undefined}>
        Disabled link
      </DfDropdownItem>
      <DfDropdownItem disabled aria-selected={options ? false : undefined}>
        Disabled button
      </DfDropdownItem>
    </>
  );
}
