import { useState } from 'react';
import { StarRating } from './StarRating';

export function RatingDemo() {
  const [rating, setRating] = useState(3);
  return (
    <>
      <StarRating value={rating} onChange={setRating} />
      <p>
        Parent sees: {rating}{' '}
        <button type="button" onClick={() => setRating(0)}>
          Reset
        </button>
      </p>
    </>
  );
}
