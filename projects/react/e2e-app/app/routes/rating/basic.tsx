import { DfRating } from '@design-factory/react/rating';

export default function RatingBasic() {
  return (
    <div style={{ display: 'block', padding: 'var(--df-spacing-2) var(--df-spacing-3)' }}>
      <DfRating defaultValue={3} max={5} resettable />
    </div>
  );
}
