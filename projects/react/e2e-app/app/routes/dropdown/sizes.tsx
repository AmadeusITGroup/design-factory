import { useSearchParams } from 'react-router';
import { DfDropdown, DfDropdownItem, DfDropdownMenu, DfDropdownToggle } from '@design-factory/react/dropdown';

export default function DropdownSizes() {
  const [params] = useSearchParams();
  const value = params.get('size');
  const size = value === 'sm' || value === 'lg' ? value : 'md';
  return (
    <div id="container" style={{ padding: '0 100px 140px 0', display: 'inline-block' }}>
      <DfDropdown size={size}>
        <DfDropdownToggle size={size}>Sized</DfDropdownToggle>
        <DfDropdownMenu role="listbox">
          <DfDropdownItem aria-selected={false}>First item</DfDropdownItem>
          <DfDropdownItem aria-selected={false}>Second item</DfDropdownItem>
        </DfDropdownMenu>
      </DfDropdown>
    </div>
  );
}
