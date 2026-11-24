import { Component, computed, input } from '@angular/core';
import type { Role } from '../../../shared/contacts';

const colors: Record<Role, string> = {
  friend: '#2f9e44',
  family: '#e8590c',
  work: '#1971c2',
  other: '#868e96',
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
      border: 1px solid var(--accent);
      border-radius: 999px;
      color: var(--accent);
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
