import { DfTag, type DfTagSize } from '@design-factory/react/tag';
import styles from './demo.module.css';

const sizes: DfTagSize[] = ['md', 'lg'];

export default function TagSizing() {
  return (
    <div className={styles['container']}>
      {sizes.map((size) => (
        <section key={size} id={`df-tag-sizing-${size}`} className={styles['group']}>
          <div id={`df-tag-sizing-${size}-soft`} className={styles['cell']}>
            <DfTag type="info" size={size} appearance="soft" aria-label="Close">
              Info
            </DfTag>
          </div>
          <div id={`df-tag-sizing-${size}-outline`} className={styles['cell']}>
            <DfTag type="info" size={size} appearance="outline" aria-label="Close">
              Info
            </DfTag>
          </div>
        </section>
      ))}
    </div>
  );
}
