import { Component, signal } from '@angular/core';
import { RenderChild } from './render-child';

@Component({
  selector: 'app-render-demo',
  imports: [RenderChild],
  template: `
    <div class="row">
      <button type="button" (click)="clicks.update((n) => n + 1)">
        Parent clicks: {{ clicks() }}
      </button>
      <button type="button" (click)="name.set(name() === 'Ada' ? 'Grace' : 'Ada')">
        Rename child
      </button>
    </div>
    <app-render-child [name]="name()" />
  `,
})
export class RenderDemo {
  clicks = signal(0);
  name = signal('Ada');
}
