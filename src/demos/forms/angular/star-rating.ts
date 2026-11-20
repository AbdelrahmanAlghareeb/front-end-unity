import { Component, model } from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';

/**
 * Implementing FormValueControl (just a `value` model) means this control also
 * works with signal forms: <app-star-rating [formField]="f.rating" />
 */
@Component({
  selector: 'app-star-rating',
  template: `
    <div class="row" role="radiogroup" aria-label="Rating">
      @for (n of stars; track n) {
        <button
          type="button"
          role="radio"
          [attr.aria-checked]="value() === n"
          [attr.aria-label]="n + ' stars'"
          (click)="value.set(n)"
        >
          {{ n <= value() ? '★' : '☆' }}
        </button>
      }
    </div>
  `,
})
export class StarRating implements FormValueControl<number> {
  // model() = an input the component can also write back to the parent
  value = model(0);
  stars = [1, 2, 3, 4, 5];
}
