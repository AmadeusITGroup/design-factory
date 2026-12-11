import { BasicTrail } from './basic-trail';
import styles from './links-visited.module.css';

export default function BreadcrumbLinksVisited() {
  return (
    <div id="default" className={styles['container']}>
      <BasicTrail />
    </div>
  );
}
