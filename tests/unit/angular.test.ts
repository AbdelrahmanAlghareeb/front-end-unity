import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { ContactSearch } from '../../src/demos/binding/angular/contact-search';

describe('Angular ContactSearch', () => {
  it('filters contacts by name', async () => {
    const fixture = TestBed.createComponent(ContactSearch);
    await fixture.whenStable();

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = 'gr';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelectorAll('li').length).toBe(1);
  });
});
