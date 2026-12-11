import { DfDropdown, DfDropdownMenu, DfDropdownToggle } from '@design-factory/react/dropdown';
import { DfIcon } from '@design-factory/react/icon';
import styles from '../button/button.module.css';

export default function DropdownToggle() {
  return (
    <div className="demo-grid">
      <div className={styles['demo-row']}>
        <div id="solid" className={styles['demo-cell']}>
          <DfDropdown>
            <DfDropdownMenu />
            <DfDropdownToggle appearance="solid">Solid</DfDropdownToggle>
          </DfDropdown>
        </div>
        <div id="outline" className={styles['demo-cell']}>
          <DfDropdown>
            <DfDropdownMenu />
            <DfDropdownToggle appearance="outline">Outline</DfDropdownToggle>
          </DfDropdown>
        </div>
        <div id="outline-transparent" className={styles['demo-cell']}>
          <DfDropdown>
            <DfDropdownMenu />
            <DfDropdownToggle appearance="outline" transparent>
              Transparent
            </DfDropdownToggle>
          </DfDropdown>
        </div>
      </div>
      <div className={styles['demo-row']}>
        <div id="with-icon" className={styles['demo-cell']}>
          <DfDropdown>
            <DfDropdownMenu />
            <DfDropdownToggle appearance="outline">
              <DfIcon className="icon-df-bluetooth" />
              Icon
            </DfDropdownToggle>
          </DfDropdown>
        </div>
      </div>
    </div>
  );
}
