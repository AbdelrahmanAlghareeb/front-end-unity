import { Component, DestroyRef, afterNextRender, effect, inject, input } from '@angular/core';
import type { OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { LifecycleLog } from './lifecycle-log';

@Component({
  selector: 'app-lifecycle-child',
  template: `<p>Child sees count = {{ count() }}</p>`,
})
export class LifecycleChild implements OnChanges, OnInit, OnDestroy {
  count = input(0);
  private log = inject(LifecycleLog);

  constructor() {
    this.log.add('constructor (inputs not set yet)');

    // Runs once, after the component is first rendered to the DOM
    afterNextRender(() => this.log.add('afterNextRender: DOM is ready'));

    // Re-runs whenever a signal it reads changes
    effect(() => this.log.add(`effect: count is ${this.count()}`));

    // Modern alternative to ngOnDestroy
    inject(DestroyRef).onDestroy(() => this.log.add('DestroyRef.onDestroy'));
  }

  ngOnChanges(changes: SimpleChanges) {
    const c = changes['count'];
    if (c) this.log.add(`ngOnChanges: count ${c.previousValue ?? '–'} → ${c.currentValue}`);
  }

  ngOnInit() {
    this.log.add('ngOnInit: inputs are ready');
  }

  ngOnDestroy() {
    this.log.add('ngOnDestroy');
  }
}
