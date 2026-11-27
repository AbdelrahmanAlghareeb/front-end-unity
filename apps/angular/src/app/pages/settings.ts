import { Component, inject } from '@angular/core';
import { Session } from '../session';

// This component is loaded only when /settings is visited (loadComponent)
@Component({
  selector: 'app-settings',
  template: `
    <h1>Settings</h1>
    <label class="check">
      <input
        type="checkbox"
        [checked]="session.compact()"
        (change)="session.compact.set($any($event.target).checked)"
      />
      Compact list
    </label>
    <p class="muted">This page's code was loaded on demand.</p>
  `,
})
export class Settings {
  session = inject(Session);
}
