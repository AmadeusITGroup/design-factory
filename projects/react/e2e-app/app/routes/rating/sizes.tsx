import { DfRating } from '@design-factory/react/rating';

export default function RatingSizes() {
  return (
    <>
      <div className="mb-5">
        <DfRating size="sm" defaultValue={1} max={5} showValue aria-label="small rating" />
      </div>

      <div className="mb-5">
        <DfRating defaultValue={2} max={5} showValue aria-label="default rating" />
      </div>

      <div>
        <DfRating size="lg" defaultValue={3} max={5} showValue aria-label="large rating" />
      </div>
    </>
  );
}
