import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { DfButton } from '@design-factory/react/button';
import { DfButtonGroup } from '@design-factory/react/buttongroup';
import { DfDropdown, DfDropdownMenu, DfDropdownToggle } from '@design-factory/react/dropdown';
import { DemoItems, OpenControls, placement } from './demo';

export default function DropdownSplit() {
  const [params] = useSearchParams();
  const [open, setOpen] = useState(false);
  const appearance = params.get('appearance') === 'outline' ? 'outline' : 'solid';
  return (
    <>
      <OpenControls setOpen={setOpen} styled logical />
      <div id="container" style={{ paddingBlock: '0 170px', paddingInline: '0 120px', display: 'inline-block' }}>
        <div id="dropdown-container" style={{ padding: 20 }}>
          <DfDropdown open={open} onOpenChange={setOpen} placement={placement(params)}>
            <DfButtonGroup aria-label="Split button" appearance={appearance}>
              <DfButton>Split</DfButton>
              <DfDropdownToggle aria-label="Toggle Dropdown" />
              <DfDropdownMenu>
                <DemoItems href="#" disabledHref="#" />
              </DfDropdownMenu>
            </DfButtonGroup>
          </DfDropdown>
        </div>
      </div>
    </>
  );
}
