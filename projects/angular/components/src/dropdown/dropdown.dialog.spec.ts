import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';
import { DfDropdown } from './dropdown';
import { DfDropdownItemLink } from './dropdown-item';
import { DfDropdownToggle } from './dropdown-toggle';

@Component({
  template: `
    <dialog open>
      <button [dfDropdownToggle]="dropdown">Toggle</button>
    </dialog>
    <df-dropdown #dropdown container="body">
      <a dfDropdownItem>Item</a>
    </df-dropdown>
  `,
  imports: [DfDropdown, DfDropdownItemLink, DfDropdownToggle]
})
class DropdownDialogTestComponent {
  readonly dropdown = viewChild.required(DfDropdown);
}

describe('DfDropdown in an open dialog', () => {
  afterEach(() => {
    document.querySelectorAll('df-dropdown-window').forEach((element) => element.remove());
  });

  it('appends the menu to the toggle dialog when container is "body"', async () => {
    const fixture = TestBed.createComponent(DropdownDialogTestComponent);
    await fixture.whenStable();
    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;

    fixture.componentInstance.dropdown().open();
    await fixture.whenStable();

    expect(dialog.querySelector(':scope > df-dropdown-window')).not.toBeNull();
  });
});
