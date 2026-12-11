import {
  DfCard,
  DfCardBody,
  DfCardCaption,
  DfCardCheckbox,
  DfCardCheckboxGroup,
  DfCardGroup,
  DfCardHeader,
  DfCardMedia,
  DfCardRadio,
  DfCardRadioGroup
} from '@design-factory/react/card';
import styles from './card.module.css';
import { mountains } from './mountains';

export default function CardGroup() {
  const media = { src: mountains, alt: 'Blue mountains beneath a yellow sun' };
  return (
    <div id="card-group" className={`${styles['stage']} ${styles['groups']}`}>
      <DfCardGroup>
        <DfCard>
          <DfCardMedia {...media} />
          <DfCardHeader>
            <h3>First card</h3>
          </DfCardHeader>
          <DfCardBody>
            <p>A wider card with more supporting text to demonstrate varying heights.</p>
            <DfCardCaption>Updated today</DfCardCaption>
          </DfCardBody>
        </DfCard>
        <DfCard>
          <DfCardMedia {...media} />
          <DfCardHeader>
            <h3>Second card</h3>
          </DfCardHeader>
          <DfCardBody>
            <p>A short card with the same image height.</p>
          </DfCardBody>
        </DfCard>
        <DfCard>
          <DfCardMedia {...media} />
          <DfCardHeader>
            <h3>Third card</h3>
          </DfCardHeader>
          <DfCardBody>
            <p>Another card with an image and a longer paragraph that wraps onto several lines.</p>
            <DfCardCaption>Updated last week</DfCardCaption>
          </DfCardBody>
        </DfCard>
      </DfCardGroup>
      <DfCardCheckboxGroup>
        <DfCardGroup>
          <DfCardCheckbox defaultChecked>
            <DfCardHeader>First extra</DfCardHeader>
            <DfCardBody>
              <DfCardCaption>An independent selection.</DfCardCaption>
            </DfCardBody>
          </DfCardCheckbox>
          <DfCardCheckbox>
            <DfCardHeader>Second extra</DfCardHeader>
            <DfCardBody>
              <DfCardCaption>Another independent selection.</DfCardCaption>
            </DfCardBody>
          </DfCardCheckbox>
          <DfCardCheckbox>
            <DfCardHeader>Third extra</DfCardHeader>
            <DfCardBody>
              <DfCardCaption>A third independent selection.</DfCardCaption>
            </DfCardBody>
          </DfCardCheckbox>
        </DfCardGroup>
      </DfCardCheckboxGroup>
      <DfCardRadioGroup defaultValue="first">
        <DfCardGroup>
          <DfCardRadio value="first">
            <DfCardHeader>First option</DfCardHeader>
            <DfCardBody>
              <DfCardCaption>A single selection.</DfCardCaption>
            </DfCardBody>
          </DfCardRadio>
          <DfCardRadio value="second">
            <DfCardHeader>Second option</DfCardHeader>
            <DfCardBody>
              <DfCardCaption>Another single selection.</DfCardCaption>
            </DfCardBody>
          </DfCardRadio>
          <DfCardRadio value="third">
            <DfCardHeader>Third option</DfCardHeader>
            <DfCardBody>
              <DfCardCaption>A third single selection.</DfCardCaption>
            </DfCardBody>
          </DfCardRadio>
        </DfCardGroup>
      </DfCardRadioGroup>
    </div>
  );
}
