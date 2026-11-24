import { Component, computed, signal } from '@angular/core';
import { seedContacts } from '../../../shared/contacts';
import { ContactRow } from './contact-row';

@Component({
  selector: 'app-contact-picker',
  imports: [ContactRow],
  template: `
    <div class="row">
      @for (c of contacts; track c.id) {
        <app-contact-row
          [contact]="c"
          [selected]="c.id === selectedId()"
          (pick)="selectedId.set($event)"
        />
      }
    </div>
    @if (selected(); as c) {
      <p class="result">{{ c.name }} · {{ c.email }} · {{ c.phone }}</p>
    }
  `,
})
export class ContactPicker {
  contacts = seedContacts;
  selectedId = signal<number | null>(null);
  selected = computed(() => this.contacts.find((c) => c.id === this.selectedId()));
}
