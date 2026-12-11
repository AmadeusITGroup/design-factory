import { DfButton, DfIconButton } from '@design-factory/react/button';
import styles from './button.module.css';

export default function ButtonMirror() {
  return (
    <div className={`demo-grid ${styles['demo-grid-alt-body']}`}>
      <div id="icon-primary" className={styles['demo-row']}>
        <div id="icon-primary-solid" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Primary solid icon"
            mirror
            variant="primary"
            appearance="solid"
            className="icon-df-bluetooth"
          />
        </div>
        <div id="icon-primary-outline" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Primary outline icon"
            mirror
            variant="primary"
            appearance="outline"
            className="icon-df-bluetooth"
          />
        </div>
        <div id="icon-primary-text" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Primary text icon"
            mirror
            variant="primary"
            appearance="text"
            className="icon-df-bluetooth"
          />
        </div>
      </div>

      <div id="icon-neutral" className={styles['demo-row']}>
        <div id="icon-neutral-solid" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Neutral solid icon"
            mirror
            variant="neutral"
            appearance="solid"
            className="icon-df-bluetooth"
          />
        </div>
        <div id="icon-neutral-outline" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Neutral outline icon"
            mirror
            variant="neutral"
            appearance="outline"
            className="icon-df-bluetooth"
          />
        </div>
        <div id="icon-neutral-text" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Neutral text icon"
            mirror
            variant="neutral"
            appearance="text"
            className="icon-df-bluetooth"
          />
        </div>
      </div>

      <div id="icon-danger" className={styles['demo-row']}>
        <div id="icon-danger-solid" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Danger solid icon"
            mirror
            variant="danger"
            appearance="solid"
            className="icon-df-bluetooth"
          />
        </div>
        <div id="icon-danger-outline" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Danger outline icon"
            mirror
            variant="danger"
            appearance="outline"
            className="icon-df-bluetooth"
          />
        </div>
        <div id="icon-danger-text" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Danger text icon"
            mirror
            variant="danger"
            appearance="text"
            className="icon-df-bluetooth"
          />
        </div>
      </div>

      <div className={styles['demo-row']}>
        <div id="primary-solid" className={styles['demo-cell']}>
          <DfButton mirror variant="primary" appearance="solid">
            Solid
          </DfButton>
        </div>
        <div id="primary-outline" className={styles['demo-cell']}>
          <DfButton mirror variant="primary" appearance="outline">
            Outline
          </DfButton>
        </div>
        <div id="primary-text" className={styles['demo-cell']}>
          <DfButton mirror variant="primary" appearance="text">
            Text
          </DfButton>
        </div>
      </div>

      <div className={styles['demo-row']}>
        <div id="danger-solid" className={styles['demo-cell']}>
          <DfButton mirror variant="danger" appearance="solid">
            Solid
          </DfButton>
        </div>
        <div id="danger-outline" className={styles['demo-cell']}>
          <DfButton mirror variant="danger" appearance="outline">
            Outline
          </DfButton>
        </div>
        <div id="danger-text" className={styles['demo-cell']}>
          <DfButton mirror variant="danger" appearance="text">
            Text
          </DfButton>
        </div>
      </div>
    </div>
  );
}
