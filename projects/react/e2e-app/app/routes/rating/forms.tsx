import { useState } from 'react';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/react/form-field';
import { DfRating } from '@design-factory/react/rating';

export default function RatingForms() {
  const [rating, setRating] = useState<number | null>(null);
  const invalid = rating === null;

  return (
    <form noValidate onSubmit={(event) => event.preventDefault()}>
      <DfFormField required invalid={invalid}>
        <DfLabel>Rate us</DfLabel>
        <span id="rating-description" hidden>
          Choose a rating from one to five stars.
        </span>
        <DfRating
          resettable
          showValue
          aria-describedby="rating-description"
          ariaValueText={(current, max) => `Rating: ${current} out of ${max} stars`}
          value={rating}
          onValueChange={setRating}
        />
        {!invalid && (
          <DfHint className="rating-valid-feedback" style={{ color: 'var(--df-color-success-alt-default-foreground)' }}>
            Thanks!
          </DfHint>
        )}
        {invalid && <DfError>Please rate us</DfError>}
      </DfFormField>
    </form>
  );
}
