import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, RouterLink } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { DfDropdown } from './dropdown';
import { DfDropdownItemButton, DfDropdownItemLink } from './dropdown-item';

@Component({
  selector: 'app-dropdown-item-test',
  template: ` <a dfDropdownItem [active]="active()" [disabled]="disabled()">Item</a> `,
  imports: [DfDropdownItemLink]
})
class DropdownItemTestComponent {
  active = signal(false);
  disabled = signal(false);
}

@Component({
  selector: 'app-dropdown-item-button-test',
  template: ` <button dfDropdownItem [active]="active()" [disabled]="disabled()">Item</button> `,
  imports: [DfDropdownItemButton]
})
class DropdownItemButtonTestComponent {
  active = signal(false);
  disabled = signal(false);
}

@Component({
  selector: 'app-dropdown-item-default-test',
  template: ` <a dfDropdownItem>Item</a> `,
  imports: [DfDropdownItemLink]
})
class DropdownItemDefaultTestComponent {}

describe('DfDropdownItem', () => {
  it('preserves explicit item roles in a relocated dropdown', async () => {
    @Component({
      template: `
        <df-dropdown role="menu" container="body" [opened]="true">
          <button dfDropdownItem role="menuitemcheckbox">Checkbox</button>
          <a dfDropdownItem role="menuitemradio">Radio</a>
          <button dfDropdownItem>Action</button>
          <button dfDropdownItem [role]="itemRole()">Dynamic</button>
        </df-dropdown>
      `,
      imports: [DfDropdown, DfDropdownItemButton, DfDropdownItemLink]
    })
    class ExplicitRolesTestComponent {
      readonly itemRole = signal('menuitemcheckbox');
    }

    const fixture = TestBed.createComponent(ExplicitRolesTestComponent);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('df-dropdown').hasAttribute('role')).toBe(false);
    const items = document.body.querySelectorAll('df-dropdown-window [dfDropdownItem]');
    expect(Array.from(items, (item) => item.getAttribute('role'))).toEqual([
      'menuitemcheckbox',
      'menuitemradio',
      'menuitem',
      'menuitemcheckbox'
    ]);
    fixture.componentInstance.itemRole.set('menuitemradio');
    await fixture.whenStable();
    expect(items[3].getAttribute('role')).toBe('menuitemradio');
    fixture.destroy();
  });

  it('renders with default classes', async () => {
    const fixture = TestBed.createComponent(DropdownItemDefaultTestComponent);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('[dfDropdownItem]');
    expect(item.className).toBe('df-dropdown-item');
  });

  it('applies df-active class when active is true', async () => {
    const fixture = TestBed.createComponent(DropdownItemTestComponent);
    fixture.componentInstance.active.set(true);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('[dfDropdownItem]');
    expect(item.classList.contains('df-active')).toBe(true);

    fixture.componentInstance.active.set(false);
    await fixture.whenStable();

    expect(item.classList.contains('df-active')).toBe(false);
  });

  it('toggles df-active class dynamically', async () => {
    const fixture = TestBed.createComponent(DropdownItemTestComponent);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('[dfDropdownItem]');

    fixture.componentInstance.active.set(true);
    await fixture.whenStable();
    expect(item.classList.contains('df-active')).toBe(true);

    fixture.componentInstance.active.set(false);
    await fixture.whenStable();
    expect(item.classList.contains('df-active')).toBe(false);
  });

  it('handles active="true" string as boolean', async () => {
    @Component({
      template: `<a dfDropdownItem active="true">Item</a>`,
      imports: [DfDropdownItemLink]
    })
    class TestItemWithStringAttribute {}

    const fixture = TestBed.createComponent(TestItemWithStringAttribute);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('[dfDropdownItem]');
    expect(item.classList.contains('df-active')).toBe(true);
  });

  it('toggles aria-disabled attribute dynamically', async () => {
    const fixture = TestBed.createComponent(DropdownItemTestComponent);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('[dfDropdownItem]');

    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    expect(item.getAttribute('aria-disabled')).toBe('true');

    fixture.componentInstance.disabled.set(false);
    await fixture.whenStable();
    expect(item.hasAttribute('aria-disabled')).toBe(false);
  });

  it('handles disabled="true" string as boolean', async () => {
    @Component({
      template: `<a dfDropdownItem disabled="true">Item</a>`,
      imports: [DfDropdownItemLink]
    })
    class TestItemWithDisabledAttribute {}

    const fixture = TestBed.createComponent(TestItemWithDisabledAttribute);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('[dfDropdownItem]');
    expect(item.getAttribute('aria-disabled')).toBe('true');
  });

  it('toggles native disabled attribute on button', async () => {
    const fixture = TestBed.createComponent(DropdownItemButtonTestComponent);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('[dfDropdownItem]') as HTMLButtonElement;

    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    expect(item.disabled).toBe(true);

    fixture.componentInstance.disabled.set(false);
    await fixture.whenStable();
    expect(item.disabled).toBe(false);
  });

  it('leaves a native href attribute untouched', async () => {
    @Component({
      template: `<a dfDropdownItem href="/x">Item</a>`,
      imports: [DfDropdownItemLink]
    })
    class TestStaticLink {}

    const fixture = TestBed.createComponent(TestStaticLink);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('[dfDropdownItem]') as HTMLAnchorElement;
    expect(item.getAttribute('href')).toBe('/x');
  });

  it('blocks navigation on a disabled static link while keeping its href', async () => {
    @Component({
      template: `<a dfDropdownItem href="/x" [disabled]="disabled()">Item</a>`,
      imports: [DfDropdownItemLink]
    })
    class TestDisabledLink {
      disabled = signal(true);
    }

    const fixture = TestBed.createComponent(TestDisabledLink);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('[dfDropdownItem]') as HTMLAnchorElement;
    expect(item.getAttribute('href')).toBe('/x');
    expect(item.getAttribute('tabindex')).toBe('-1');

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    item.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });

  it('lets routerLink manage the href and does not clobber it', async () => {
    @Component({
      template: `<a dfDropdownItem routerLink="/x">Item</a>`,
      imports: [DfDropdownItemLink, RouterLink]
    })
    class TestRouterLink {}

    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(TestRouterLink);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('[dfDropdownItem]') as HTMLAnchorElement;
    expect(item.getAttribute('href')).toBe('/x');
  });

  it('prevents navigation when a routerLink item is disabled', async () => {
    @Component({
      template: `<a dfDropdownItem routerLink="/x" [disabled]="disabled()">Item</a>`,
      imports: [DfDropdownItemLink, RouterLink]
    })
    class TestDisabledRouterLink {
      disabled = signal(true);
    }

    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(TestDisabledRouterLink);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('[dfDropdownItem]') as HTMLAnchorElement;
    expect(item.getAttribute('tabindex')).toBe('-1');

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    item.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });

  it('works with dfDropdownItem on link or button', async () => {
    @Component({
      template: `
        <a dfDropdownItem>Link</a>
        <button dfDropdownItem>Button</button>
      `,
      imports: [DfDropdownItemLink, DfDropdownItemButton]
    })
    class TestMultipleElements {}

    const fixture = TestBed.createComponent(TestMultipleElements);
    await fixture.whenStable();

    const items = fixture.nativeElement.querySelectorAll('[dfDropdownItem]');
    expect(items.length).toBe(2);
    items.forEach((item: HTMLElement) => {
      expect(item.classList.contains('df-dropdown-item')).toBe(true);
    });
  });
});
