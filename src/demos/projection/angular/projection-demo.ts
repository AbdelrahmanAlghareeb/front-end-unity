import { Component } from '@angular/core';
import { seedContacts } from '../../../shared/contacts';
import { ContactList } from './contact-list';

@Component({
  selector: 'app-projection-demo',
  imports: [ContactList],
  template: `
    <app-contact-list [contacts]="contacts">
      <strong header>Favourites ({{ contacts.length }})</strong>

      <ng-template #item let-contact>
        ★ {{ contact.name }} <small>{{ contact.email }}</small>
      </ng-template>

      <button type="button">Add favourite</button>
    </app-contact-list>
  `,
})
export class ProjectionDemo {
  contacts = seedContacts.filter((c) => c.favourite);
}
