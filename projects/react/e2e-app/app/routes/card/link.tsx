import { DfCardBody, DfCardCaption, DfCardHeader, DfCardLink } from '@design-factory/react/card';
import styles from './card.module.css';

export default function CardLink() {
  return (
    <div id="card-link" className={`${styles['stage']} ${styles['gallery']}`}>
      <DfCardLink id="interactive-card" href="/card/basic">
        <DfCardHeader>View itinerary</DfCardHeader>
        <DfCardBody>
          <span className="card-description">See the flights and dates for your upcoming trip.</span>
          <DfCardCaption>Departing next week</DfCardCaption>
        </DfCardBody>
      </DfCardLink>
      <DfCardLink id="disabled-card" href="https://www.google.com/" disabled>
        <DfCardHeader>Past itinerary</DfCardHeader>
        <DfCardBody>
          <span className="card-description">This trip has ended and its itinerary is no longer available.</span>
        </DfCardBody>
      </DfCardLink>
    </div>
  );
}
