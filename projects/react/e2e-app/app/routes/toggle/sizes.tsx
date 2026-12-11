import { useSearchParams } from 'react-router';
import { DfToggle } from '@design-factory/react/toggle';

export default function ToggleSizes() {
  const [searchParams] = useSearchParams();
  const checked = searchParams.get('checked') === '1';

  return (
    <div
      id="sizes"
      style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: 'fit-content', padding: '5px' }}
    >
      <div id="size-sm">
        <DfToggle key={checked ? 'checked' : 'unchecked'} size="sm" defaultChecked={checked} aria-label="Connection">
          {checked ? 'Connected' : 'Disconnected'}
        </DfToggle>
      </div>

      <div id="size-default">
        <DfToggle key={checked ? 'checked' : 'unchecked'} defaultChecked={checked} aria-label="Connection">
          {checked ? 'Connected' : 'Disconnected'}
        </DfToggle>
      </div>

      <div id="size-lg">
        <DfToggle key={checked ? 'checked' : 'unchecked'} size="lg" defaultChecked={checked} aria-label="Connection">
          {checked ? 'Connected' : 'Disconnected'}
        </DfToggle>
      </div>
    </div>
  );
}
