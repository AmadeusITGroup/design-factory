import { DfSeparator } from '@design-factory/react/separator';

export default function SeparatorHorizontal() {
  return (
    <>
      <div>Above default</div>
      <DfSeparator />
      <div>Below default (no margin)</div>

      <div>Above with margin</div>
      <DfSeparator style={{ marginBlock: '1rem' }} />
      <div>Below with margin</div>
    </>
  );
}
