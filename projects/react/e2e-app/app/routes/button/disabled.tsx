import { Link } from 'react-router';
import { DfButton, DfIconButton } from '@design-factory/react/button';
import { DfIcon } from '@design-factory/react/icon';
import styles from './button.module.css';

export default function ButtonDisabled() {
  return (
    <div className="demo-grid">
      <div id="shared-disabled">
        <div className={styles['demo-row']}>
          <div id="before" className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="outline">
              Before
            </DfButton>
          </div>
        </div>

        <div id="text-disabled" className={styles['demo-row']}>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="solid" disabled>
              Solid
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="outline" disabled>
              Outline
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="text" disabled>
              Text
            </DfButton>
          </div>
        </div>

        <div id="with-icon-disabled" className={styles['demo-row']}>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="solid" disabled>
              <DfIcon className="icon-df-bluetooth" />
              Solid
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="outline" disabled>
              <DfIcon className="icon-df-bluetooth" />
              Outline
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="text" disabled>
              <DfIcon className="icon-df-bluetooth" />
              Text
            </DfButton>
          </div>
        </div>

        <div id="icon-only-disabled" className={styles['demo-row']}>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Disabled"
              variant="primary"
              appearance="solid"
              disabled
              className="icon-df-bluetooth"
            />
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Disabled outline"
              variant="primary"
              appearance="outline"
              disabled
              className="icon-df-bluetooth"
            />
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Disabled link"
              variant="primary"
              appearance="text"
              disabled
              className="icon-df-bluetooth"
            />
          </div>
        </div>

        <div id="transparent-disabled" className={styles['demo-row']}>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="solid" transparent disabled>
              Solid
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="outline" transparent disabled>
              Outline
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfButton variant="primary" appearance="text" transparent disabled>
              Text
            </DfButton>
          </div>
          <div className={styles['demo-cell']}>
            <DfIconButton
              aria-label="Disabled transparent icon"
              variant="primary"
              appearance="outline"
              transparent
              disabled
              className="icon-df-bluetooth"
            />
          </div>
        </div>
      </div>

      <div id="links-disabled" className={styles['demo-row']}>
        <div className={styles['demo-cell']}>
          <DfButton id="router-link-disabled" render={<Link to="/" />} variant="primary" appearance="solid" disabled>
            Solid
          </DfButton>
        </div>
        <div className={styles['demo-cell']}>
          <DfButton href="#" variant="primary" appearance="outline" disabled>
            Outline
          </DfButton>
        </div>
        <div className={styles['demo-cell']}>
          <DfButton href="#" variant="primary" appearance="text" disabled>
            Text
          </DfButton>
        </div>
      </div>

      <div id="mirror-disabled" className={`${styles['demo-row']} ${styles['demo-grid-alt-body']}`}>
        <div className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="solid" mirror disabled>
            Solid
          </DfButton>
        </div>
        <div className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="outline" mirror disabled>
            Outline
          </DfButton>
        </div>
        <div className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Disabled mirror icon"
            variant="primary"
            appearance="outline"
            mirror
            disabled
            className="icon-df-bluetooth"
          />
        </div>
        <div className={styles['demo-cell']}>
          <DfButton href="#" variant="primary" appearance="outline" mirror disabled>
            Outline link
          </DfButton>
        </div>
      </div>

      <div id="mirror-transparent-disabled" className={`${styles['demo-row']} ${styles['demo-grid-alt-body']}`}>
        <div className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="solid" mirror transparent disabled>
            Solid
          </DfButton>
        </div>
        <div className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="outline" mirror transparent disabled>
            Outline
          </DfButton>
        </div>
        <div className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="text" mirror transparent disabled>
            Text
          </DfButton>
        </div>
        <div className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Disabled mirror transparent icon"
            variant="primary"
            appearance="outline"
            mirror
            transparent
            disabled
            className="icon-df-bluetooth"
          />
        </div>
      </div>

      <div className={styles['demo-row']}>
        <div id="after" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="outline">
            After
          </DfButton>
        </div>
      </div>
    </div>
  );
}
