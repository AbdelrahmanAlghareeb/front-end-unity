import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `<p>Page not found. <a routerLink="/">Back to contacts</a></p>`,
})
export class NotFound {}
