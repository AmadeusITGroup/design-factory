import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { DfDropdown, DfDropdownMenu, DfDropdownToggle } from '@design-factory/react/dropdown';
import { DfIcon } from '@design-factory/react/icon';
import { DemoItems, OpenControls, placement } from './demo';

export default function DropdownIcononly() {
  const [params] = useSearchParams();
  const [open, setOpen] = useState(false);
  return (
    <>
      <OpenControls setOpen={setOpen} styled />
      <div id="container" style={{ padding: 170, display: 'inline-block' }}>
        <div id="dropdown-container" style={{ padding: 20 }}>
          <DfDropdown open={open} onOpenChange={setOpen} placement={placement(params)}>
            <DfDropdownToggle iconOnly aria-label="More options">
              <DfIcon className="fa-light fa-ellipsis-v" />
            </DfDropdownToggle>
            <DfDropdownMenu>
              <DemoItems>Button not active with a long text</DemoItems>
            </DfDropdownMenu>
          </DfDropdown>
        </div>
      </div>
    </>
  );
}
