import { useSearchParams } from 'react-router';
import { DfAlert } from '@design-factory/react/alert';
import styles from './alert.module.css';

export default function AlertCollapsible() {
  const [searchParams] = useSearchParams();
  const requestedSize = searchParams.get('size');
  const size = requestedSize === 'sm' || requestedSize === 'md' || requestedSize === 'lg' ? requestedSize : undefined;

  return (
    <DfAlert
      className={styles['alert']}
      expandable
      dismissible
      size={size}
      title={
        <>
          <strong>Warning!</strong> check yourself, you're not looking too good.
        </>
      }
    >
      {' '}
      Amadeus Selling Platform Connect is the next-generation booking and fullfilment for travel agencies that's
      designed to free you from technology constraints so you can put your passion to work.{' '}
    </DfAlert>
  );
}
