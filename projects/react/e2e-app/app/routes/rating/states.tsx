import { DfRating } from '@design-factory/react/rating';

export default function RatingStates() {
  return (
    <>
      <div className="mb-3">
        <DfRating defaultValue={2} max={5} showValue aria-label="default rating" />
      </div>

      <div className="mb-3">
        <DfRating value={2} max={5} showValue readOnly aria-label="readonly rating" />
      </div>

      <div>
        <DfRating value={2} max={5} showValue disabled aria-label="disabled rating" />
      </div>
    </>
  );
}
