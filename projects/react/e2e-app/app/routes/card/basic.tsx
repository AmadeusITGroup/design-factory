import { useState } from 'react';
import { DfButton } from '@design-factory/react/button';
import {
  DfCard,
  DfCardActions,
  DfCardBody,
  DfCardCaption,
  DfCardHeader,
  DfCardMedia,
  DfCardSubtitle
} from '@design-factory/react/card';
import styles from './card.module.css';
import { mountains } from './mountains';

export default function CardBasic() {
  const [actionClicks, setActionClicks] = useState(0);
  const [shareClicks, setShareClicks] = useState(0);
  const media = { src: mountains, alt: 'Illustrated mountain landscape' };
  const shareAppearance = 'outline';
  return (
    <>
      <div id="card-basic" className={`${styles['stage']} ${styles['gallery']}`}>
        <DfCard id="static-card">
          <DfCardHeader>
            <h3>Booking details</h3>
          </DfCardHeader>
          <DfCardBody>
            <p>Review your itinerary and travel documents before departure.</p>
            <DfCardCaption>Updated today</DfCardCaption>
            <span data-testid="extra-content">Confirmation available</span>
          </DfCardBody>
        </DfCard>
        <DfCard id="borderless-card" borderless>
          <DfCardHeader>
            <h3>Travel notes</h3>
          </DfCardHeader>
          <DfCardBody>
            <p>Keep your plans and reminders in one place.</p>
          </DfCardBody>
        </DfCard>
        <DfCard id="image-card">
          <DfCardMedia {...media} />
          <DfCardHeader>
            <h3>Mountain escape</h3>
            <DfCardSubtitle>A short subtitle</DfCardSubtitle>
          </DfCardHeader>
          <DfCardBody>
            <p>Explore the trails and plan your next trip.</p>
            <DfCardCaption>Updated yesterday</DfCardCaption>
            <span data-testid="extra-content">More information</span>
          </DfCardBody>
          <DfCardActions>
            <DfButton onClick={() => setActionClicks((count) => count + 1)}>Read article</DfButton>
            <DfButton
              appearance={shareAppearance}
              ref={(button) => button?.setAttribute('appearance', shareAppearance)}
              onClick={() => setShareClicks((count) => count + 1)}
            >
              Share article
            </DfButton>
          </DfCardActions>
        </DfCard>
        <DfCard id="padded-image-card">
          <DfCardMedia {...media} withPadding />
          <DfCardHeader>
            <h3>Padded image</h3>
          </DfCardHeader>
          <DfCardBody>
            <p>Content below the padded image.</p>
          </DfCardBody>
        </DfCard>
      </div>
      <output id="action-clicks">Action clicks: {actionClicks}</output>
      <output id="secondary-action-clicks">Share clicks: {shareClicks}</output>
    </>
  );
}
