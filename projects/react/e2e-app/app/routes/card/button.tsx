import { useState } from 'react';
import { DfCardBody, DfCardButton, DfCardCaption, DfCardGroup, DfCardHeader } from '@design-factory/react/card';
import styles from './card.module.css';

export default function CardButton() {
  const [clicks, setClicks] = useState(0);
  const click = () => setClicks((count) => count + 1);
  return (
    <>
      <div id="card-button" className={`${styles['stage']} ${styles['gallery']}`}>
        <DfCardButton id="interactive-card" onClick={click}>
          <DfCardHeader>View itinerary</DfCardHeader>
          <DfCardBody>
            <span className="card-description">See the flights and dates for your upcoming trip.</span>
            <DfCardCaption>Departing next week</DfCardCaption>
          </DfCardBody>
        </DfCardButton>
        <DfCardButton id="disabled-card" disabled onClick={click}>
          <DfCardHeader>Past itinerary</DfCardHeader>
          <DfCardBody>
            <span className="card-description">This trip has ended and its itinerary is no longer available.</span>
          </DfCardBody>
        </DfCardButton>
      </div>
      <output id="interactive-clicks">Card clicks: {clicks}</output>
      <div id="card-button-joined" className={styles['stage']}>
        <DfCardGroup>
          <DfCardButton id="joined-first-card">
            <DfCardHeader>Outbound itinerary</DfCardHeader>
            <DfCardBody>
              <span>View flights and dates for your outbound trip.</span>
            </DfCardBody>
          </DfCardButton>
          <DfCardButton>
            <DfCardHeader>Return itinerary</DfCardHeader>
            <DfCardBody>
              <span>View your return trip.</span>
            </DfCardBody>
          </DfCardButton>
        </DfCardGroup>
      </div>
    </>
  );
}
