import { DfTagButton, type DfTagSize } from '@design-factory/react/tag';
import styles from '../tag/demo.module.css';

const sizes: DfTagSize[] = ['md', 'lg'];

export default function TagButtonSizing() {
  return (
    <div className={styles['container']}>
      {sizes.map((size) => (
        <section key={size} id={`df-tag-button-sizing-${size}`} className={styles['group']}>
          <div id={`df-tag-button-sizing-${size}-soft`} className={styles['cell']}>
            <DfTagButton type="info" size={size} appearance="soft" aria-label="Info">
              Info
            </DfTagButton>
          </div>
          <div id={`df-tag-button-sizing-${size}-outline`} className={styles['cell']}>
            <DfTagButton type="info" size={size} appearance="outline" aria-label="Info">
              Info
            </DfTagButton>
          </div>
        </section>
      ))}
    </div>
  );
}
