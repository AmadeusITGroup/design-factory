import { Component, signal, viewChild, viewChildren } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router, RouterLink, RouterOutlet } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DfTabLink } from './tab-link';
import { DfTabSetNav } from './tabset-nav';
import { DfTabSetNavPanel } from './tabset-nav-panel';

@Component({ template: '' })
class RouteContent {}

@Component({
  imports: [DfTabSetNav, DfTabLink, DfTabSetNavPanel, RouterLink, RouterOutlet],
  template: `
    @if (showNav()) {
      <df-tabset-nav [panel]="panel">
        <a
          #summary
          dfTabLink
          id="summary-tab"
          routerLink="/summary"
          [disabled]="summaryDisabled()"
          [closable]="summaryClosable()"
          (closeRequested)="onCloseRequested('summary')"
        >
          {{ summary.isSelected() ? 'Summary (current)' : 'Summary' }}
        </a>
        <a
          dfTabLink
          routerLink="/details"
          [routerLinkActiveOptions]="{ exact: exactDetails() }"
          closable
          (closeRequested)="onCloseRequested('details')"
        >
          Details
        </a>
        @if (showUnlinked()) {
          <a dfTabLink>Unlinked</a>
        }
      </df-tabset-nav>
    }
    <df-tabset-nav-panel #panel id="record-panel"><router-outlet /></df-tabset-nav-panel>
  `
})
class TabSetNavHost {
  readonly nav = viewChild.required(DfTabSetNav);
  readonly links = viewChildren(DfTabLink);
  readonly summaryDisabled = signal(false);
  readonly summaryClosable = signal(true);
  readonly exactDetails = signal(true);
  readonly showNav = signal(true);
  readonly showUnlinked = signal(false);
  readonly panel = viewChild.required(DfTabSetNavPanel);
  readonly onCloseRequested = vi.fn();
}

describe('DfTabSetNav', () => {
  let fixture: ComponentFixture<TabSetNavHost>;
  let tabset: TabSetNavHost;
  let router: Router;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          ['summary', 'summary/child', 'details', 'details/child', 'other'].map((path) => ({
            path,
            component: RouteContent
          }))
        )
      ]
    });
    fixture = TestBed.createComponent(TabSetNavHost);
    tabset = fixture.componentInstance;
    router = TestBed.inject(Router);
    await fixture.whenStable();
  });

  it('uses supplied IDs for the link and panel associations', async () => {
    await router.navigateByUrl('/summary');
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const link = root.querySelector<HTMLElement>('[role="tab"]')!;
    const panel = root.querySelector<HTMLElement>('[role="tabpanel"]')!;

    expect(link.id).toBe('summary-tab');
    expect(link.getAttribute('aria-controls')).toBe('record-panel');
    expect(panel.id).toBe('record-panel');
    expect(panel.getAttribute('aria-labelledby')).toBe('summary-tab');
  });

  it('keeps the parent tab selected on child pages, including URLs with parameters and fragments', async () => {
    expect(tabset.links().map((link) => link.isSelected())).toEqual([false, false]);

    await router.navigateByUrl('/summary/child;mode=compact?view=full#note');
    await fixture.whenStable();

    expect(tabset.nav().selectedTab()).toBe(tabset.links()[0]);
    expect(tabset.links().map((link) => link.isSelected())).toEqual([true, false]);
  });

  it('uses exact route matching when requested, and updates when that setting changes', async () => {
    await router.navigateByUrl('/details');
    await fixture.whenStable();
    expect(tabset.nav().selectedTab()).toBe(tabset.links()[1]);

    await router.navigateByUrl('/details/child');
    await fixture.whenStable();
    expect(tabset.nav().selectedTab()).toBeUndefined();

    tabset.exactDetails.set(false);
    await fixture.whenStable();
    expect(tabset.nav().selectedTab()).toBe(tabset.links()[1]);
  });

  it('keeps the current tab selected when disabled, and clears selection on unrelated pages', async () => {
    await router.navigateByUrl('/summary');
    await fixture.whenStable();
    tabset.summaryDisabled.set(true);
    await fixture.whenStable();
    expect(tabset.nav().selectedTab()).toBe(tabset.links()[0]);

    await router.navigateByUrl('/other');
    await fixture.whenStable();
    expect(tabset.nav().selectedTab()).toBeUndefined();
  });

  it('renders a tab without RouterLink without selecting or navigating to it', async () => {
    tabset.showUnlinked.set(true);
    await router.navigateByUrl('/summary');
    await fixture.whenStable();

    const unlinked = tabset.links()[2].element;
    expect(unlinked.hasAttribute('href')).toBe(false);
    expect(unlinked.getAttribute('aria-selected')).toBe('false');

    unlinked.click();
    await fixture.whenStable();
    expect(router.url).toBe('/summary');
    expect(tabset.nav().selectedTab()).toBe(tabset.links()[0]);
  });

  it('exposes the Delete shortcut only while the link is enabled and closable', async () => {
    const link = tabset.links()[0].element;
    expect(link.getAttribute('aria-keyshortcuts')).toBe('Delete');

    tabset.summaryDisabled.set(true);
    await fixture.whenStable();
    expect(link.getAttribute('aria-keyshortcuts')).toBeNull();

    tabset.summaryDisabled.set(false);
    await fixture.whenStable();
    expect(link.getAttribute('aria-keyshortcuts')).toBe('Delete');

    tabset.summaryClosable.set(false);
    await fixture.whenStable();
    expect(link.getAttribute('aria-keyshortcuts')).toBeNull();
  });

  it('requests closing without following the link, and stays silent while the link is disabled', async () => {
    await router.navigateByUrl('/summary');
    await fixture.whenStable();
    const close = (index: number) =>
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('.df-tabset-close')[index];

    close(1).click();
    await fixture.whenStable();
    expect(tabset.onCloseRequested).toHaveBeenCalledExactlyOnceWith('details');
    expect(router.url).toBe('/summary');

    const middleClick = new MouseEvent('auxclick', { bubbles: true, cancelable: true, button: 1 });
    close(1).dispatchEvent(middleClick);
    expect(middleClick.defaultPrevented).toBe(true);

    tabset.summaryDisabled.set(true);
    await fixture.whenStable();
    close(0).click();
    await fixture.whenStable();
    expect(tabset.onCloseRequested).toHaveBeenCalledTimes(1);
  });

  it('clears the panel connection when the tabset is removed', async () => {
    await router.navigateByUrl('/summary');
    await fixture.whenStable();
    expect(tabset.panel().labelledBy()).toBeDefined();

    tabset.showNav.set(false);
    await fixture.whenStable();
    expect(tabset.panel().labelledBy()).toBeUndefined();
  });
});
