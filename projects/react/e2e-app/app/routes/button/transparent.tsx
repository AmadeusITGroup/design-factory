import { useSearchParams } from 'react-router';
import { DfButton, DfIconButton } from '@design-factory/react/button';
import styles from './button.module.css';

export default function ButtonTransparent() {
  const [searchParams] = useSearchParams();
  const surface = searchParams.get('surface') ?? 'visual';

  return (
    <div className="demo-grid" data-surface={surface}>
      <div className={`${styles['transparent-surface']} transparent-surface-subtle`}>
        <div id="transparent-off" className={styles['demo-row']}>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="solid">
              Solid
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="outline">
              Outline
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="text">
              Text
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Solid icon only"
              variant="primary"
              appearance="solid"
              className="icon-df-bluetooth"
            />
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Outline icon only"
              variant="primary"
              appearance="outline"
              className="icon-df-bluetooth"
            />
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Text icon only"
              variant="primary"
              appearance="text"
              className="icon-df-bluetooth"
            />
          </div>
        </div>

        <div id="transparent-on" className={styles['demo-row']}>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="solid" transparent>
              Solid
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="outline" transparent>
              Outline
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="text" transparent>
              Text
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Solid icon only transparent"
              variant="primary"
              appearance="solid"
              transparent
              className="icon-df-bluetooth"
            />
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Outline icon only transparent"
              variant="primary"
              appearance="outline"
              transparent
              className="icon-df-bluetooth"
            />
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Text icon only transparent"
              variant="primary"
              appearance="text"
              transparent
              className="icon-df-bluetooth"
            />
          </div>
        </div>
      </div>

      <div className={`${styles['transparent-surface']} ${styles['transparent-surface-inverse']}`}>
        <div id="mirror-transparent-off" className={styles['demo-row']}>
          <div className={styles['demo-cell']}>
            <DfButton mirror variant="primary" appearance="solid">
              Solid
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton mirror variant="primary" appearance="outline">
              Outline
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton mirror variant="primary" appearance="text">
              Text
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Mirror solid icon only"
              mirror
              variant="primary"
              appearance="solid"
              className="icon-df-bluetooth"
            />
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Mirror outline icon only"
              mirror
              variant="primary"
              appearance="outline"
              className="icon-df-bluetooth"
            />
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Mirror text icon only"
              mirror
              variant="primary"
              appearance="text"
              className="icon-df-bluetooth"
            />
          </div>
        </div>

        <div id="mirror-transparent-on" className={styles['demo-row']}>
          <div className={styles['demo-cell']}>
            <DfButton mirror variant="primary" appearance="solid" transparent>
              Solid
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton mirror variant="primary" appearance="outline" transparent>
              Outline
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton mirror variant="primary" appearance="text" transparent>
              Text
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Mirror solid icon only transparent"
              mirror
              variant="primary"
              appearance="solid"
              transparent
              className="icon-df-bluetooth"
            />
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Mirror outline icon only transparent"
              mirror
              variant="primary"
              appearance="outline"
              transparent
              className="icon-df-bluetooth"
            />
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Mirror text icon only transparent"
              mirror
              variant="primary"
              appearance="text"
              transparent
              className="icon-df-bluetooth"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
