import { Component, input, output } from '@angular/core';
import type { Contact } from '../../../shared/contacts';

@Component({
  selector: 'app-contact-row',
  template: `
    <button type="button" [attr.aria-pressed]="selected()" (click)="pick.emit(contact().id)">
      {{ selected() ? '▶' : '' }} {{ contact().name }}
    </button>
  `,
})
export class ContactRow {
  contact = input.required<Contact>(); // data in
  selected = input(false);
  pick = output<number>(); // event out
}
