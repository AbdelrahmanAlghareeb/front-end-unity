import { Injectable, signal } from '@angular/core';

/** Collects hook messages; the parent provides it, the child injects it. */
@Injectable()
export class LifecycleLog {
  readonly entries = signal<string[]>([]);
  add(message: string) {
    this.entries.update((e) => [...e, message]);
  }
  clear() {
    this.entries.set([]);
  }
}
