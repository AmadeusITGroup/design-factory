import { DfButton } from '@design-factory/react/button';
import buttonStyles from './button.module.css';
import styles from './links-visited.module.css';

export default function ButtonLinksVisited() {
  return (
    <>
      <div id="default" className={styles['section']}>
        <DfButton href="/">Primary solid</DfButton>
      </div>

      <div id="mirror" className={`${buttonStyles['demo-grid-alt-body']} ${styles['section']}`}>
        <DfButton href="/" mirror>
          Primary solid
        </DfButton>
      </div>
    </>
  );
}
