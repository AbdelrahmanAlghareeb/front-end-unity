import { Component } from '@angular/core';
import { roles } from '../../../shared/contacts';
import { RoleBadge } from './role-badge';

@Component({
  selector: 'app-styling-demo',
  imports: [RoleBadge],
  template: `
    <div class="row">
      @for (r of roles; track r) {
        <app-role-badge [role]="r" />
      }
    </div>
    <p><span class="badge">Not styled: the badge styles stayed inside RoleBadge</span></p>
  `,
})
export class StylingDemo {
  roles = roles;
}
