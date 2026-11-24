import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

const KEY = 'fu-note-angular';

@Component({
  selector: 'app-note-autosave',
  imports: [FormsModule],
  template: `
    <div class="field">
      <label for="ng-note">Note about this contact</label>
      <textarea id="ng-note" rows="3" [(ngModel)]="note"></textarea>
      <p class="hint">{{ status() }}</p>
    </div>
  `,
})
export class NoteAutosave {
  note = signal(localStorage.getItem(KEY) ?? '');
  status = signal('Saved');

  constructor() {
    let firstRun = true;
    // Re-runs whenever `note` changes. onCleanup runs before the next run,
    // so only the last keystroke in a 600 ms window is saved.
    effect((onCleanup) => {
      const text = this.note();
      if (firstRun) {
        firstRun = false; // effects also run once at start — skip that one
        return;
      }
      this.status.set('Typing…');
      const timer = setTimeout(() => {
        localStorage.setItem(KEY, text);
        this.status.set(`Saved at ${new Date().toLocaleTimeString()}`);
      }, 600);
      onCleanup(() => clearTimeout(timer));
    });
  }
}
