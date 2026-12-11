import { useSearchParams } from 'react-router';
import { DfButton } from '@design-factory/react/button';
import { DfButtonGroup } from '@design-factory/react/buttongroup';
import { isButtonDisabled } from './disabled-mode';
import styles from './demo.module.css';

export default function ButtonGroupLinks() {
  const [params] = useSearchParams();
  const mirror = params.get('mirror') === 'true';
  const disabled = params.get('disabled');

  return (
    <div className={`demo-grid ${styles['grid']}${mirror ? ` ${styles['mirror']}` : ''}`}>
      <div className={`demo-row ${styles['row']}`}>
        <div id="horizontal" className={`demo-cell ${styles['cell']}`}>
          <DfButtonGroup appearance="outline" aria-label="Basic links example" mirror={mirror}>
            <DfButton href="/buttongroup/links" appearance="solid" disabled={isButtonDisabled(disabled, 0)}>
              Main Action
            </DfButton>
            <DfButton href="/buttongroup/links" disabled={isButtonDisabled(disabled, 1)}>
              Left
            </DfButton>
            <DfButton href="/buttongroup/links" disabled={isButtonDisabled(disabled, 2)}>
              Middle
            </DfButton>
            <DfButton href="/buttongroup/links" disabled={isButtonDisabled(disabled, 3)}>
              Right
            </DfButton>
          </DfButtonGroup>
        </div>
      </div>

      <div className={`demo-row ${styles['row']}`}>
        <div id="vertical" className={`demo-cell ${styles['cell']}`}>
          <DfButtonGroup
            orientation="vertical"
            appearance="outline"
            aria-label="Basic vertical links example"
            mirror={mirror}
          >
            <DfButton href="/buttongroup/links" appearance="solid" disabled={isButtonDisabled(disabled, 0)}>
              Main Action
            </DfButton>
            <DfButton href="/buttongroup/links" disabled={isButtonDisabled(disabled, 1)}>
              Top
            </DfButton>
            <DfButton href="/buttongroup/links" disabled={isButtonDisabled(disabled, 2)}>
              Middle
            </DfButton>
            <DfButton href="/buttongroup/links" disabled={isButtonDisabled(disabled, 3)}>
              Bottom
            </DfButton>
          </DfButtonGroup>
        </div>
      </div>
    </div>
  );
}
