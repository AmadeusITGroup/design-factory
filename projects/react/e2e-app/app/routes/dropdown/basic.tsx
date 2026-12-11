import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { DfDropdown, DfDropdownMenu, DfDropdownToggle } from '@design-factory/react/dropdown';
import { DemoItems, OpenControls, placement } from './demo';

export default function DropdownBasic() {
  const [params] = useSearchParams();
  const [open, setOpen] = useState(false);
  const container = params.get('container') === 'body' ? 'body' : null;
  return (
    <>
      <OpenControls setOpen={setOpen} />
      <div id="container" style={{ padding: 170, display: 'inline-block' }}>
        <div id="dropdown-container" style={{ padding: 20 }}>
          <DfDropdown open={open} onOpenChange={setOpen} placement={placement(params)} container={container}>
            <DfDropdownToggle>Basic dropdown</DfDropdownToggle>
            <DfDropdownMenu role="listbox">
              <DemoItems options>Button not active with a long text</DemoItems>
            </DfDropdownMenu>
          </DfDropdown>
        </div>
      </div>
      <div style={{ padding: 'var(--df-spacing-1)' }}>
        <button id="btn-after" type="button">
          After
        </button>
      </div>
    </>
  );
}
