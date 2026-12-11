import { DfButton, DfIconButton } from '@design-factory/react/button';
import styles from './button.module.css';

export default function ButtonLinks() {
  return (
    <>
      <div id="default" className="demo-grid">
        <div id="default-text" className={styles['demo-row']}>
          <div id="primary-solid" className={styles['demo-cell']}>
            <DfButton href="#" variant="primary" appearance="solid">
              Primary solid
            </DfButton>
          </div>
          <div id="primary-outline" className={styles['demo-cell']}>
            <DfButton href="#" variant="primary" appearance="outline">
              Primary outline
            </DfButton>
          </div>
          <div id="primary-text" className={styles['demo-cell']}>
            <DfButton href="#" variant="primary" appearance="text">
              Primary text
            </DfButton>
          </div>
        </div>

        <div id="default-icon" className={styles['demo-row']}>
          <div id="icon-primary-solid" className={styles['demo-cell']}>
            <DfIconButton
              href="#"
              aria-label="Primary solid icon"
              variant="primary"
              appearance="solid"
              className="icon-df-bluetooth"
            />
          </div>
          <div id="icon-primary-outline" className={styles['demo-cell']}>
            <DfIconButton
              href="#"
              aria-label="Primary outline icon"
              variant="primary"
              appearance="outline"
              className="icon-df-bluetooth"
            />
          </div>
          <div id="icon-primary-text" className={styles['demo-cell']}>
            <DfIconButton
              href="#"
              aria-label="Primary text icon"
              variant="primary"
              appearance="text"
              className="icon-df-bluetooth"
            />
          </div>
        </div>
      </div>

      <div id="mirror" className={`demo-grid ${styles['demo-grid-alt-body']}`}>
        <div id="mirror-text" className={styles['demo-row']}>
          <div id="mirror-primary-solid" className={styles['demo-cell']}>
            <DfButton href="#" variant="primary" appearance="solid" mirror>
              Primary solid
            </DfButton>
          </div>
          <div id="mirror-primary-outline" className={styles['demo-cell']}>
            <DfButton href="#" variant="primary" appearance="outline" mirror>
              Primary outline
            </DfButton>
          </div>
          <div id="mirror-primary-text" className={styles['demo-cell']}>
            <DfButton href="#" variant="primary" appearance="text" mirror>
              Primary text
            </DfButton>
          </div>
        </div>

        <div id="mirror-icon" className={styles['demo-row']}>
          <div id="mirror-icon-primary-solid" className={styles['demo-cell']}>
            <DfIconButton
              href="#"
              aria-label="Mirror primary solid icon"
              variant="primary"
              appearance="solid"
              mirror
              className="icon-df-bluetooth"
            />
          </div>
          <div id="mirror-icon-primary-outline" className={styles['demo-cell']}>
            <DfIconButton
              href="#"
              aria-label="Mirror primary outline icon"
              variant="primary"
              appearance="outline"
              mirror
              className="icon-df-bluetooth"
            />
          </div>
          <div id="mirror-icon-primary-text" className={styles['demo-cell']}>
            <DfIconButton
              href="#"
              aria-label="Mirror primary text icon"
              variant="primary"
              appearance="text"
              mirror
              className="icon-df-bluetooth"
            />
          </div>
        </div>
      </div>
    </>
  );
}
