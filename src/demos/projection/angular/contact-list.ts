import { Component, TemplateRef, contentChild, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import type { Contact } from '../../../shared/contacts';

@Component({
  selector: 'app-contact-list',
  imports: [NgTemplateOutlet],
  template: `
    <section class="panel-box">
      <header><ng-content select="[header]">Contacts</ng-content></header>
      <ul class="plain">
        @for (c of contacts(); track c.id) {
          <li>
            @if (itemTemplate(); as tpl) {
              <!-- render the parent's template, passing the contact in -->
              <ng-container *ngTemplateOutlet="tpl; context: { $implicit: c }" />
            } @else {
              {{ c.name }}
            }
          </li>
        }
      </ul>
      <footer><ng-content /></footer>
    </section>
  `,
  styles: `
    .panel-box {
      display: grid;
      gap: 0.5rem;
      padding: 0.75rem;
      border: 1px solid var(--sl-color-gray-5);
      border-radius: 0.5rem;
    }
  `,
})
export class ContactList {
  contacts = input.required<Contact[]>();
  // The parent's <ng-template #item let-contact>
  itemTemplate = contentChild<TemplateRef<{ $implicit: Contact }>>('item');
}
