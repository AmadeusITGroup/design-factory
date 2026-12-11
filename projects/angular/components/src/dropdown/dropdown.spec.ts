import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfDropdown, DfDropdownRole, DfDropdownSize } from './dropdown';
import { DfDropdownItemButton, DfDropdownItemLink } from './dropdown-item';
import { DfDropdownToggle } from './dropdown-toggle';

@Component({
  template: `
    <button [dfDropdownToggle]="dropdown">Toggle</button>
    <df-dropdown #dropdown [placement]="placement()" [size]="size()" [role]="role()">
      <a dfDropdownItem>Item 1</a>
      <a dfDropdownItem>Item 2</a>
      <button dfDropdownItem>Item 3</button>
    </df-dropdown>
  `,
  imports: [DfDropdown, DfDropdownToggle, DfDropdownItemLink, DfDropdownItemButton]
})
class DropdownTestComponent {
  readonly dropdown = viewChild.required(DfDropdown);
  readonly placement = signal('bottom-start');
  readonly size = signal<DfDropdownSize>('md');
  readonly role = signal<DfDropdownRole | null>(null);
}

@Component({
  template: `
    <df-dropdown #dropdown>
      <div class="test-content">Test Content</div>
    </df-dropdown>
  `,
  imports: [DfDropdown]
})
class DropdownContentTestComponent {
  readonly dropdown = viewChild.required(DfDropdown);
}

@Component({
  template: `
    <df-dropdown #dropdown [opened]="opened()" (openedChange)="onOpenedChange($event)">
      <a dfDropdownItem>Item 1</a>
    </df-dropdown>
  `,
  imports: [DfDropdown, DfDropdownItemLink]
})
class DropdownOpenBindingTestComponent {
  readonly dropdown = viewChild.required(DfDropdown);
  readonly opened = signal(false);
  readonly onOpenedChange = vi.fn();
}

@Component({
  template: `
    <df-dropdown #dropdown [container]="container()">
      <a dfDropdownItem>Item 1</a>
    </df-dropdown>
  `,
  imports: [DfDropdown, DfDropdownItemLink]
})
class DropdownContainerTestComponent {
  readonly dropdown = viewChild.required(DfDropdown);
  readonly elementRef = inject(ElementRef);
  readonly container = signal<'body' | null>(null);
}

@Component({
  // The interpolation reads `menu.isOpen()` in the parent template, before the `df-dropdown` declared
  // below it. Parent bindings are evaluated before the child component's `ngOnInit`, i.e. before the
  // child's inputs are applied, so this reproduces the crash if the widget is not created eagerly.
  template: `
    <span class="state">{{ menu.isOpen() }}</span>
    <df-dropdown #menu [opened]="opened()">
      <a dfDropdownItem>Item 1</a>
    </df-dropdown>
  `,
  imports: [DfDropdown, DfDropdownItemLink]
})
class DropdownEarlyAccessTestComponent {
  readonly menu = viewChild.required(DfDropdown);
  readonly opened = signal(false);
}

describe('DfDropdown', () => {
  afterEach(() => {
    document.querySelectorAll('df-dropdown-window').forEach((element) => element.remove());
  });

  it('does not crash when isOpen() is read before the widget inputs are applied', async () => {
    const fixture = TestBed.createComponent(DropdownEarlyAccessTestComponent);
    // The initial change detection evaluates the parent binding `menu.isOpen()` before the child
    // df-dropdown's inputs are applied; this must not throw and must reflect the default state.
    await expect(fixture.whenStable()).resolves.not.toThrow();

    expect(fixture.nativeElement.querySelector('.state').textContent).toContain('false');
    expect(fixture.componentInstance.menu().isOpen()).toBe(false);
  });

  it('reflects the opened input through isOpen()', async () => {
    const fixture = TestBed.createComponent(DropdownEarlyAccessTestComponent);
    fixture.componentInstance.opened.set(true);

    await expect(fixture.whenStable()).resolves.not.toThrow();

    expect(fixture.nativeElement.querySelector('.state').textContent).toContain('true');
    expect(fixture.componentInstance.menu().isOpen()).toBe(true);
  });

  it('renders with default classes and attributes', async () => {
    const fixture = TestBed.createComponent(DropdownTestComponent);
    await fixture.whenStable();

    const dropdownWindowBeforeOpen = document.body.querySelector('df-dropdown-window');
    expect(dropdownWindowBeforeOpen).toBeNull();

    fixture.componentInstance.dropdown().open();
    await fixture.whenStable();

    const dropdownWindow = document.body.querySelector('df-dropdown-window') as HTMLElement;
    expect(dropdownWindow).not.toBeNull();
    expect(dropdownWindow.classList.contains('df-dropdown')).toBe(true);
  });

  it('opens/closes the dropdown programmatically', async () => {
    const fixture = TestBed.createComponent(DropdownTestComponent);
    await fixture.whenStable();
    const dropdown = fixture.componentInstance.dropdown();

    expect(dropdown.isOpen()).toBe(false);

    dropdown.open();
    await fixture.whenStable();
    expect(dropdown.isOpen()).toBe(true);

    const getDropdownWindow = () => document.body.querySelector<HTMLElement>('df-dropdown-window');

    expect(getDropdownWindow()).not.toBeNull();
    expect(getDropdownWindow()?.classList.contains('df-show')).toBe(true);

    dropdown.close();
    await fixture.whenStable();
    expect(dropdown.isOpen()).toBe(false);

    expect(getDropdownWindow()).toBeNull();

    dropdown.toggle();
    await fixture.whenStable();
    expect(getDropdownWindow()).not.toBeNull();

    dropdown.toggle();
    await fixture.whenStable();
    expect(getDropdownWindow()).toBeNull();

    dropdown.close();
    await fixture.whenStable();
    expect(getDropdownWindow()).toBeNull();
  });

  it('supports open input binding and openChange output', async () => {
    const fixture = TestBed.createComponent(DropdownOpenBindingTestComponent);
    await fixture.whenStable();

    const getDropdownWindow = () => document.body.querySelector<HTMLElement>('df-dropdown-window');

    expect(fixture.componentInstance.dropdown().isOpen()).toBe(false);
    expect(getDropdownWindow()).toBeNull();

    fixture.componentInstance.opened.set(true);
    await fixture.whenStable();

    expect(fixture.componentInstance.dropdown().isOpen()).toBe(true);
    expect(getDropdownWindow()).not.toBeNull();

    expect(fixture.componentInstance.onOpenedChange).not.toHaveBeenCalled();

    fixture.componentInstance.dropdown().close();
    await fixture.whenStable();

    expect(fixture.componentInstance.onOpenedChange).toHaveBeenCalledWith(false);
  });

  it('opens/closes the dropdown with the open()/close() API', async () => {
    const fixture = TestBed.createComponent(DropdownTestComponent);
    await fixture.whenStable();
    const dropdown = fixture.componentInstance.dropdown();

    const getDropdownWindow = () => document.body.querySelector<HTMLElement>('df-dropdown-window');

    expect(dropdown.isOpen()).toBe(false);
    expect(getDropdownWindow()).toBeNull();

    dropdown.open();
    await fixture.whenStable();
    expect(dropdown.isOpen()).toBe(true);
    expect(getDropdownWindow()).not.toBeNull();

    dropdown.close();
    await fixture.whenStable();
    expect(dropdown.isOpen()).toBe(false);
    expect(getDropdownWindow()).toBeNull();
  });

  it('show/hide projected content when dropdown is open/close', async () => {
    const fixture = TestBed.createComponent(DropdownContentTestComponent);
    await fixture.whenStable();
    const dropdown = fixture.componentInstance.dropdown();

    let content = document.body.querySelector('.test-content');
    expect(content).toBeNull();

    dropdown.open();
    await fixture.whenStable();

    content = document.body.querySelector('.test-content');
    expect(content).not.toBeNull();

    fixture.componentInstance.dropdown().close();
    await fixture.whenStable();

    content = document.body.querySelector('.test-content');
    expect(content).toBeNull();
  });

  describe('size input', () => {
    it('applies the expected size classes', async () => {
      const fixture = TestBed.createComponent(DropdownTestComponent);
      await fixture.whenStable();

      const dropdown = fixture.componentInstance.dropdown();
      const getDropdownWindow = () => document.body.querySelector<HTMLElement>('df-dropdown-window')!;

      dropdown.open();
      await fixture.whenStable();

      expect(getDropdownWindow().classList.contains('df-dropdown-sm')).toBe(false);
      expect(getDropdownWindow().classList.contains('df-dropdown-md')).toBe(false);
      expect(getDropdownWindow().classList.contains('df-dropdown-lg')).toBe(false);

      dropdown.close();
      await fixture.whenStable();

      fixture.componentInstance.size.set('sm');
      dropdown.open();
      await fixture.whenStable();

      expect(getDropdownWindow().classList.contains('df-dropdown-sm')).toBe(true);
      expect(getDropdownWindow().classList.contains('df-dropdown-md')).toBe(false);
      expect(getDropdownWindow().classList.contains('df-dropdown-lg')).toBe(false);

      dropdown.close();
      await fixture.whenStable();

      fixture.componentInstance.size.set('lg');
      dropdown.open();
      await fixture.whenStable();

      expect(getDropdownWindow().classList.contains('df-dropdown-sm')).toBe(false);
      expect(getDropdownWindow().classList.contains('df-dropdown-md')).toBe(false);
      expect(getDropdownWindow().classList.contains('df-dropdown-lg')).toBe(true);
    });
  });

  describe('container input', () => {
    it('renders the menu inline (in the host element) by default', async () => {
      const fixture = TestBed.createComponent(DropdownContainerTestComponent);
      await fixture.whenStable();

      const dropdown = fixture.componentInstance.dropdown();
      const host = fixture.componentInstance.elementRef.nativeElement as HTMLElement;

      dropdown.open();
      await fixture.whenStable();

      const dropdownWindow = document.body.querySelector('df-dropdown-window') as HTMLElement;
      expect(dropdownWindow).not.toBeNull();
      // inline: the window lives inside the df-dropdown host, not as a direct child of body
      expect(host.querySelector('df-dropdown-window')).toBe(dropdownWindow);
      expect(dropdownWindow.parentElement).not.toBe(document.body);
      // inline rendering uses an absolute positioning strategy
      expect(dropdownWindow.style.position).toBe('absolute');

      dropdown.close();
      await fixture.whenStable();
    });

    it('appends the menu to document.body when container is "body"', async () => {
      const fixture = TestBed.createComponent(DropdownContainerTestComponent);
      fixture.componentInstance.container.set('body');
      await fixture.whenStable();

      const dropdown = fixture.componentInstance.dropdown();
      const host = fixture.componentInstance.elementRef.nativeElement as HTMLElement;

      dropdown.open();
      await fixture.whenStable();

      const dropdownWindow = document.body.querySelector('df-dropdown-window') as HTMLElement;
      expect(dropdownWindow).not.toBeNull();
      expect(dropdownWindow.parentElement).toBe(document.body);
      expect(host.querySelector('df-dropdown-window')).toBeNull();
      // the menu is always positioned with an absolute strategy, regardless of the container
      expect(dropdownWindow.style.position).toBe('absolute');

      dropdown.close();
      await fixture.whenStable();
    });
  });

  describe('aria attributes', () => {
    const getHost = (fixture: { nativeElement: HTMLElement }) => fixture.nativeElement.querySelector('df-dropdown');

    it('exposes id and aria-live on the host, and a separate id on the window', async () => {
      const fixture = TestBed.createComponent(DropdownTestComponent);
      await fixture.whenStable();

      const host = getHost(fixture)!;
      expect(host.getAttribute('id')).toBeTruthy();
      expect(host.getAttribute('aria-live')).toBe('polite');

      fixture.componentInstance.dropdown().open();
      await fixture.whenStable();

      const window = document.body.querySelector('df-dropdown-window')!;
      expect(window.getAttribute('id')).toBeNull();
      expect(window.hasAttribute('aria-live')).toBe(false);
    });

    it('does not set aria-owns when container is null', async () => {
      const fixture = TestBed.createComponent(DropdownContainerTestComponent);
      await fixture.whenStable();
      fixture.componentInstance.dropdown().open();
      await fixture.whenStable();

      expect(getHost(fixture)?.hasAttribute('aria-owns')).toBe(false);
    });

    it('sets aria-owns to the window id when container is body', async () => {
      const fixture = TestBed.createComponent(DropdownContainerTestComponent);
      fixture.componentInstance.container.set('body');
      await fixture.whenStable();
      fixture.componentInstance.dropdown().open();
      await fixture.whenStable();

      const window = document.body.querySelector('df-dropdown-window')!;
      expect(getHost(fixture)?.getAttribute('aria-owns')).toBe(window.getAttribute('id'));
    });

    it('keeps popup, toggle and item roles in sync as the role changes', async () => {
      const fixture = TestBed.createComponent(DropdownTestComponent);
      await fixture.whenStable();

      const toggle = fixture.nativeElement.querySelector('button') as HTMLElement;
      expect(toggle.hasAttribute('aria-haspopup')).toBe(false);

      fixture.componentInstance.dropdown().open();
      await fixture.whenStable();
      const popup = document.body.querySelector('df-dropdown-window')!;
      const items = popup.querySelectorAll('[dfDropdownItem]');
      for (const [role, itemRole] of [
        ['listbox', 'option'],
        ['menu', 'menuitem'],
        ['tree', 'treeitem'],
        ['grid', null],
        ['dialog', null],
        [null, null]
      ] as const) {
        fixture.componentInstance.role.set(role);
        await fixture.whenStable();
        expect(toggle.getAttribute('aria-haspopup')).toBe(role);
        expect(popup.getAttribute('role')).toBe(role);
        items.forEach((item) => expect(item.getAttribute('role')).toBe(itemRole));
      }
    });

    it('sets aria-hidden on the host only while closed', async () => {
      const fixture = TestBed.createComponent(DropdownTestComponent);
      await fixture.whenStable();

      expect(getHost(fixture)?.getAttribute('aria-hidden')).toBe('true');

      fixture.componentInstance.dropdown().open();
      await fixture.whenStable();
      expect(getHost(fixture)?.hasAttribute('aria-hidden')).toBe(false);

      fixture.componentInstance.dropdown().close();
      await fixture.whenStable();
      expect(getHost(fixture)?.getAttribute('aria-hidden')).toBe('true');
    });
  });
});
