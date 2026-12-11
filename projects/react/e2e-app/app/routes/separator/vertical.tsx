import { DfSeparator } from '@design-factory/react/separator';

export default function SeparatorVertical() {
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'stretch', height: '40px' }}>
        <div>Before (no margin)</div>
        <DfSeparator orientation="vertical" />
        <div>After (no margin)</div>
      </div>

      <div style={{ display: 'flex', alignItems: 'stretch', height: '40px' }}>
        <div>Before with margin</div>
        <DfSeparator orientation="vertical" style={{ marginInline: '1rem' }} />
        <div>After with margin</div>
      </div>
    </>
  );
}
