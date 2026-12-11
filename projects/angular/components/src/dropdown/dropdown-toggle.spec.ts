import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { DfDropdown } from './dropdown';
import { DfDropdownToggle } from './dropdown-toggle';

@Component({
  template: `
    <df-dropdown #dropdown></df-dropdown>
    <button [dfDropdownToggle]="dropdown">Toggle Button</button>
  `,
  imports: [DfDropdown, DfDropdownToggle]
})
class DropdownToggleTestComponent {
  readonly dropdown = viewChild.required(DfDropdown);
  readonly toggle = viewChild.required(DfDropdownToggle);
}

describe('DfDropdownToggle', () => {
  it('applies default classes linked to the toggle', async () => {
    const fixture = TestBed.createComponent(DropdownToggleTestComponent);
    await fixture.whenStable();
    const button = fixture.nativeElement.querySelector('button') as HTMLElement;
    expect(button.classList.contains('df-dropdown-toggle')).toBe(true);
  });

  it('show class when dropdown is opened/closed', async () => {
    const fixture = TestBed.createComponent(DropdownToggleTestComponent);
    await fixture.whenStable();
    const button = fixture.nativeElement.querySelector('button') as HTMLElement;
    const dropdown = fixture.componentInstance.dropdown();

    dropdown.open();
    await fixture.whenStable();
    expect(button.classList.contains('df-show')).toBe(true);

    dropdown.close();
    await fixture.whenStable();

    expect(button.classList.contains('df-show')).toBe(false);
  });

  it('updates the chevron icon when dropdown is opened/closed', async () => {
    const fixture = TestBed.createComponent(DropdownToggleTestComponent);
    await fixture.whenStable();
    let icon = fixture.nativeElement.querySelector('df-icon > svg') as HTMLElement;
    const dropdown = fixture.componentInstance.dropdown();

    expect(icon.getAttribute('data-icon')).toBe('chevron-down');
    expect(icon.getAttribute('data-icon')).not.toBe('chevron-up');

    dropdown.open();
    await fixture.whenStable();
    icon = fixture.nativeElement.querySelector('df-icon > svg') as HTMLElement;
    expect(icon.getAttribute('data-icon')).toBe('chevron-up');
    expect(icon.getAttribute('data-icon')).not.toBe('chevron-down');

    dropdown.close();
    await fixture.whenStable();
    icon = fixture.nativeElement.querySelector('df-icon > svg') as HTMLElement;
    expect(icon.getAttribute('data-icon')).toBe('chevron-down');
    expect(icon.getAttribute('data-icon')).not.toBe('chevron-up');
  });
});
