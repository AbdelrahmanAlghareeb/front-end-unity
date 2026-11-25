import { Component, ElementRef, input, viewChild } from '@angular/core';
import type { AfterViewChecked, DoCheck } from '@angular/core';

@Component({
  selector: 'app-render-child',
  template: `<p>
    Child shows: <strong>{{ name() }}</strong> · re-checked <output #out>0</output> times
  </p>`,
})
export class RenderChild implements DoCheck, AfterViewChecked {
  name = input('');
  private checks = -1; // don't count the first check
  private out = viewChild.required<ElementRef<HTMLOutputElement>>('out');

  // Called every time Angular checks this component — including when only the
  // parent changed. (OnPush + signals would skip it; see the text.)
  ngDoCheck() {
    this.checks++;
  }

  // Write the count straight to the DOM so showing it doesn't cause more checks
  ngAfterViewChecked() {
    this.out().nativeElement.textContent = String(this.checks);
  }
}
