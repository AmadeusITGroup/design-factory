import { DfButton, DfIconButton } from '@design-factory/react/button';
import styles from './links-external.module.css';

export default function ButtonLinksExternal() {
  return (
    <div className={styles['container']}>
      <DfButton href="https://www.google.com/" target="_blank">
        Google
      </DfButton>
      <DfIconButton
        appearance="text"
        variant="neutral"
        href="https://www.google.com/"
        aria-label="Google"
        target="_blank"
        className="fa-brands fa-google"
      />
    </div>
  );
}
