import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { describe, expect, it } from 'vitest';
import {
  DfListGroup,
  DfListGroupItem,
  DfListGroupItemButton,
  DfListGroupItemContent,
  DfListGroupItemDescription,
  DfListGroupItemLink,
  DfListGroupItemTitle,
  DfListGroupItemTrailing
} from './index';

@Component({ template: '' })
class EmptyRoute {}

describe('DfListGroup', () => {
  it('sets classes, borderless and the list role on ul and ol hosts unless a role is set', async () => {
    @Component({
      imports: [DfListGroup],
      template: `
        <ul dfListGroup id="ul" [borderless]="borderless()"></ul>
        <ol dfListGroup id="ol"></ol>
        <div dfListGroup id="div"></div>
        <div dfListGroup id="group" role="group" aria-label="Actions"></div>
        <ul dfListGroup id="ul-none" role="none"></ul>
      `
    })
    class Host {
      readonly borderless = signal(false);
    }

    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    const ul = el.querySelector('#ul')!;

    expect(ul.className).toBe('df-list-group');
    expect(ul.getAttribute('role')).toBe('list');
    expect(el.querySelector('#ol')!.getAttribute('role')).toBe('list');
    expect(el.querySelector('#div')!.hasAttribute('role')).toBe(false);
    expect(el.querySelector('#group')!.getAttribute('role')).toBe('group');
    expect(el.querySelector('#ul-none')!.getAttribute('role')).toBe('none');

    fixture.componentInstance.borderless.set(true);
    await fixture.whenStable();
    expect(ul.classList.contains('df-list-group-borderless')).toBe(true);
  });

  it('renders static items on li and div without interaction classes', async () => {
    @Component({
      imports: [DfListGroup, DfListGroupItem],
      template: `
        <ul dfListGroup>
          <li dfListGroupItem>Li</li>
        </ul>
        <div dfListGroup><div dfListGroupItem>Div</div></div>
      `
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const items = fixture.nativeElement.querySelectorAll('[dfListGroupItem]');

    expect(items.length).toBe(2);
    for (const item of items) {
      expect(item.className).toBe('df-list-group-item');
      expect(item.hasAttribute('aria-current')).toBe(false);
    }
  });
});

describe('DfListGroupItemButton', () => {
  @Component({
    imports: [DfListGroup, DfListGroupItemButton],
    template: `
      <div dfListGroup>
        <button dfListGroupItem [active]="active()" [disabled]="disabled()">Item</button>
        <button dfListGroupItem type="submit">Submit</button>
      </div>
    `
  })
  class Host {
    readonly active = signal(false);
    readonly disabled = signal(false);
  }

  it('defaults type to button and keeps an explicit type', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const [item, submit] = fixture.nativeElement.querySelectorAll('button');

    expect(item.getAttribute('type')).toBe('button');
    expect(submit.getAttribute('type')).toBe('submit');
    expect(item.className).toBe('df-list-group-item df-list-group-item-action');
  });

  it('sets df-active and aria-current="true" from active', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const item: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(item.hasAttribute('aria-current')).toBe(false);

    fixture.componentInstance.active.set(true);
    await fixture.whenStable();
    expect(item.classList.contains('df-active')).toBe(true);
    expect(item.getAttribute('aria-current')).toBe('true');

    fixture.componentInstance.active.set(false);
    await fixture.whenStable();
    expect(item.classList.contains('df-active')).toBe(false);
    expect(item.hasAttribute('aria-current')).toBe(false);
  });

  it('uses the native disabled attribute', async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    const item: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    expect(item.disabled).toBe(true);
    expect(item.hasAttribute('aria-disabled')).toBe(false);
  });
});

describe('DfListGroupItemLink', () => {
  it('sets classes and aria-current="page" from active', async () => {
    @Component({
      imports: [DfListGroupItemLink],
      template: `<a dfListGroupItem href="/x" [active]="active()">Item</a>`
    })
    class Host {
      readonly active = signal(false);
    }

    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const item: HTMLAnchorElement = fixture.nativeElement.querySelector('a');

    expect(item.className).toBe('df-list-group-item df-list-group-item-action');
    expect(item.getAttribute('href')).toBe('/x');
    expect(item.hasAttribute('aria-current')).toBe(false);

    fixture.componentInstance.active.set(true);
    await fixture.whenStable();
    expect(item.classList.contains('df-active')).toBe(true);
    expect(item.getAttribute('aria-current')).toBe('page');
  });

  it('blocks click, Enter and routerLink navigation when disabled', async () => {
    @Component({
      imports: [DfListGroupItemLink, RouterLink],
      template: `<a dfListGroupItem routerLink="/target" [disabled]="disabled()">Item</a>`
    })
    class Host {
      readonly disabled = signal(true);
    }

    TestBed.configureTestingModule({ providers: [provideRouter([{ path: 'target', component: EmptyRoute }])] });
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const router = TestBed.inject(Router);
    const item: HTMLAnchorElement = fixture.nativeElement.querySelector('a');

    expect(item.getAttribute('aria-disabled')).toBe('true');
    expect(item.getAttribute('tabindex')).toBe('-1');
    expect(item.getAttribute('href')).toBe('/target');

    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    item.dispatchEvent(click);
    const enter = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
    item.dispatchEvent(enter);
    await fixture.whenStable();

    expect(click.defaultPrevented).toBe(true);
    expect(enter.defaultPrevented).toBe(true);
    expect(router.url).toBe('/');

    fixture.componentInstance.disabled.set(false);
    await fixture.whenStable();
    expect(item.hasAttribute('aria-disabled')).toBe(false);
    expect(item.hasAttribute('tabindex')).toBe(false);

    item.click();
    await fixture.whenStable();
    expect(router.url).toBe('/target');
  });

  it('does not clear the class and aria-current set by RouterLinkActive', async () => {
    @Component({
      imports: [DfListGroupItemLink, RouterLink, RouterLinkActive],
      template: `
        <a dfListGroupItem routerLink="/target" routerLinkActive="df-active" ariaCurrentWhenActive="page">Item</a>
      `
    })
    class Host {}

    TestBed.configureTestingModule({ providers: [provideRouter([{ path: 'target', component: EmptyRoute }])] });
    const fixture = TestBed.createComponent(Host);
    await TestBed.inject(Router).navigateByUrl('/target');
    await fixture.whenStable();
    const item: HTMLAnchorElement = fixture.nativeElement.querySelector('a');

    expect(item.classList.contains('df-active')).toBe(true);
    expect(item.getAttribute('aria-current')).toBe('page');

    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();
    expect(item.classList.contains('df-active')).toBe(true);
    expect(item.getAttribute('aria-current')).toBe('page');
  });
});

describe('Structured item parts', () => {
  it('lays out every item kind as a row while it contains a content part', async () => {
    @Component({
      imports: [
        DfListGroupItem,
        DfListGroupItemButton,
        DfListGroupItemLink,
        DfListGroupItemContent,
        DfListGroupItemTitle,
        DfListGroupItemDescription,
        DfListGroupItemTrailing
      ],
      template: `
        <li dfListGroupItem>
          @if (structured()) {
            <df-list-group-item-content>
              <df-list-group-item-title>Title</df-list-group-item-title>
              <df-list-group-item-description>Description</df-list-group-item-description>
            </df-list-group-item-content>
            <df-list-group-item-trailing>Trailing</df-list-group-item-trailing>
          }
        </li>
        <div dfListGroupItem>
          @if (structured()) {
            <df-list-group-item-content />
          }
        </div>
        <button dfListGroupItem>
          @if (structured()) {
            <df-list-group-item-content />
          }
        </button>
        <a dfListGroupItem href="/x">
          @if (structured()) {
            <df-list-group-item-content />
          }
        </a>
        <div dfListGroupItem>Plain</div>
      `
    })
    class Host {
      readonly structured = signal(true);
    }

    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    const items = [...el.querySelectorAll('[dfListGroupItem]')];
    const plain = items.pop()!;

    for (const item of items) {
      expect(item.classList.contains('df-list-group-item-structured')).toBe(true);
    }
    expect(plain.classList.contains('df-list-group-item-structured')).toBe(false);
    for (const part of ['content', 'title', 'description', 'trailing']) {
      expect(el.querySelector(`df-list-group-item-${part}`)!.className).toBe(`df-list-group-item-${part}`);
    }

    fixture.componentInstance.structured.set(false);
    await fixture.whenStable();
    for (const item of items) {
      expect(item.classList.contains('df-list-group-item-structured')).toBe(false);
    }
  });
});
