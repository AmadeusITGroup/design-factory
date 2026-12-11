import { useSearchParams } from 'react-router';
import { DfToggle } from '@design-factory/react/toggle';

export default function ToggleBasic() {
  const [searchParams] = useSearchParams();
  const checked = searchParams.get('checked') === '1';

  return (
    <div id="primary" style={{ width: 'fit-content', padding: '5px' }}>
      <DfToggle key={checked ? 'checked' : 'unchecked'} defaultChecked={checked} aria-label="Connection">
        {checked ? 'Connected' : 'Disconnected'}
      </DfToggle>
    </div>
  );
}
