import { Component, signal } from '@angular/core';
import { StarRating } from './star-rating';

@Component({
  selector: 'app-rating-demo',
  imports: [StarRating],
  template: `
    <app-star-rating [(value)]="rating" />
    <p>Parent sees: {{ rating() }} <button type="button" (click)="rating.set(0)">Reset</button></p>
  `,
})
export class RatingDemo {
  rating = signal(3);
}
