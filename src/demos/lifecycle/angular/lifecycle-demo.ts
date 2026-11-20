import { Component, inject, signal } from '@angular/core';
import { LifecycleChild } from './lifecycle-child';
import { LifecycleLog } from './lifecycle-log';

@Component({
  selector: 'app-lifecycle-demo',
  imports: [LifecycleChild],
  providers: [LifecycleLog],
  template: `
    <div class="row">
      <button type="button" (click)="count.update((n) => n + 1)">Change input</button>
      <button type="button" (click)="show.update((s) => !s)">
        {{ show() ? 'Unmount child' : 'Mount child' }}
      </button>
      <button type="button" (click)="log.clear()">Clear log</button>
    </div>
    @if (show()) {
      <app-lifecycle-child [count]="count()" />
    }
    <ol class="log">
      @for (entry of log.entries(); track $index) {
        <li>{{ entry }}</li>
      }
    </ol>
  `,
})
export class LifecycleDemo {
  log = inject(LifecycleLog);
  count = signal(0);
  show = signal(true);
}
