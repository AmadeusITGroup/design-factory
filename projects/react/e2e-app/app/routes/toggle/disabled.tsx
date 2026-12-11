import { DfToggle } from '@design-factory/react/toggle';

export default function ToggleDisabled() {
  return (
    <>
      <a id="before" href="#">
        Before
      </a>

      <div
        id="shared-disabled"
        style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: 'fit-content', padding: '5px' }}
      >
        <div id="disabled-primary-off-side">
          <DfToggle aria-label="Disconnected" disabled>
            Disconnected
          </DfToggle>
        </div>

        <div id="disabled-primary-on-side">
          <DfToggle aria-label="Connected" defaultChecked disabled>
            Connected
          </DfToggle>
        </div>
      </div>

      <a id="after" href="#">
        After
      </a>
    </>
  );
}
