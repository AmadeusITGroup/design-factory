import { Link } from 'react-router';
import { DfDropdown, DfDropdownItem, DfDropdownMenu, DfDropdownToggle } from '@design-factory/react/dropdown';

export default function DropdownRouterlink() {
  return (
    <div id="dropdown-container" style={{ padding: 20 }}>
      <DfDropdown>
        <DfDropdownToggle>Router dropdown</DfDropdownToggle>
        <DfDropdownMenu role="listbox">
          <DfDropdownItem id="router-link" render={<Link to="/button/basic" />} aria-selected={false}>
            Router link
          </DfDropdownItem>
          <DfDropdownItem id="router-link-disabled" render={<Link to="/button/basic" />} disabled aria-selected={false}>
            Disabled router link
          </DfDropdownItem>
        </DfDropdownMenu>
      </DfDropdown>
    </div>
  );
}
