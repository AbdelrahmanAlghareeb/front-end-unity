import { Component, computed, input } from '@angular/core';
import type { Role } from '../../../shared/contacts';

const colors: Record<Role, string> = {
  friend: '#237032',
  family: '#c2410c',
  work: '#1971c2',
  other: '#5c636a',
};

@Component({
  selector: 'app-role-badge',
  // Bind a CSS custom property on the host element
  host: { '[style.--accent]': 'color()' },
  template: `<span class="badge">{{ role() }}</span>`,
  // Scoped by default (emulated encapsulation): `.badge` can't leak out
  styles: `
    :host {
      display: inline-block;
    }
    .badge {
      padding: 0.15rem 0.6rem;
      border-radius: 999px;
      background: var(--accent);
      color: #fff; /* every role colour has ≥ 5:1 contrast with white */
      font-weight: 600;
      text-transform: uppercase;
      font-size: 0.75rem;
    }
  `,
})
export class RoleBadge {
  role = input.required<Role>();
  color = computed(() => colors[this.role()]);
}
