import { Component, Injectable, inject, signal } from '@angular/core';

/** The shared value. Provided by a parent, injected by any descendant. */
@Injectable()
export class Accent {
  readonly color = signal('#e8590c');
}

@Component({
  selector: 'app-accent-badge',
  template: `<span class="badge" [style.background]="accent.color()">Ada Lovelace</span>`,
  styles: `
    .badge {
      padding: 0.2rem 0.6rem;
      border-radius: 999px;
      color: #fff;
    }
  `,
})
export class AccentBadge {
  // No input: it asks the injector for the nearest Accent
  accent = inject(Accent);
}

@Component({
  selector: 'app-contact-panel',
  imports: [AccentBadge],
  // The middle component knows nothing about the accent
  template: `<p>Contact: <app-accent-badge /></p>`,
})
export class ContactPanel {}

@Component({
  selector: 'app-accent-demo',
  imports: [ContactPanel],
  providers: [Accent], // a new Accent for this subtree
  template: `
    <div class="row">
      @for (c of colors; track c) {
        <button type="button" [style.color]="c" (click)="accent.color.set(c)">●</button>
      }
    </div>
    <app-contact-panel />
  `,
})
export class AccentDemo {
  accent = inject(Accent);
  colors = ['#e8590c', '#2f9e44', '#1971c2', '#9c36b5'];
}
