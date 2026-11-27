import { Injectable, signal } from '@angular/core';

/** App-wide UI state: a pretend sign-in and a display setting. */
@Injectable({ providedIn: 'root' })
export class Session {
  readonly signedIn = signal(false);
  readonly compact = signal(false);
}
