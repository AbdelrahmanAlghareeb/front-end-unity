import { Component, Injectable, inject, signal } from '@angular/core';

/** The shared value. Provided by a parent, injected by any descendant. */
@Injectable()
export class Accent {
  readonly color = signal('#c2410c');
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
      @for (c of colors; track c.value) {
        <button
          type="button"
          class="swatch"
          [style.background]="c.value"
          [attr.aria-label]="c.name"
          [attr.aria-pressed]="accent.color() === c.value"
          (click)="accent.color.set(c.value)"
        ></button>
      }
    </div>
    <app-contact-panel />
  `,
})
export class AccentDemo {
  accent = inject(Accent);
  colors = [
    { name: 'Orange', value: '#c2410c' },
    { name: 'Green', value: '#237032' },
    { name: 'Blue', value: '#1971c2' },
    { name: 'Purple', value: '#862e9c' },
  ];
}
