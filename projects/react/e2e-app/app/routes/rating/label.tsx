import { DfLabel } from '@design-factory/react/form-field';
import { DfRating } from '@design-factory/react/rating';

export default function RatingLabel() {
  return (
    <>
      <DfLabel id="small-rating-label" size="sm">
        Small
      </DfLabel>
      <DfRating size="sm" defaultValue={3} aria-labelledby="small-rating-label" />

      <DfLabel id="medium-rating-label" size="md">
        Medium
      </DfLabel>
      <DfRating size="md" defaultValue={3} aria-labelledby="medium-rating-label" />

      <DfLabel id="large-rating-label" size="lg">
        Large
      </DfLabel>
      <DfRating size="lg" defaultValue={3} aria-labelledby="large-rating-label" />
    </>
  );
}
