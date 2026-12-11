import { Component, input, model, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { DfThemeService } from '@design-factory/angular/theme';
import { DfDrawer } from '@design-factory/angular/drawer';
import { DfTopNav } from '../topnav';
import { DfTopNavQuickActions } from './topnav-quick-actions';
import { DfTopNavQuickActionThemePicker } from './topnav-quick-action-theme-picker';

@Component({
  selector: 'df-drawer',
  template: '<ng-content />'
})
class MockDfDrawer {
  readonly className = input('');
  readonly visible = model(false);
  readonly focusOnInit = input(true);
  readonly keepInDom = input(true);
  readonly container = input<HTMLElement | null>(null);
  readonly size = input<number | null>(300);
  readonly backdrop = input(true);
  readonly bodyScroll = input(false);
  readonly animated = input(true);
  readonly backdropAnimated = input(true);
  close = vi.fn();
}

function overrideDrawer() {
  TestBed.overrideComponent(DfTopNavQuickActions, {
    remove: { imports: [DfDrawer] },
    add: { imports: [MockDfDrawer] }
  });
}

function provideMockTopNav() {
  return { provide: DfTopNav, useValue: { mainNavAppliedStyle: signal<'basic' | 'mirror'>('basic') } };
}

function provideMockThemeService(selected: string) {
  return {
    provide: DfThemeService,
    useValue: { selected: signal(selected), setTheme: vi.fn() }
  };
}

const THEME_OPTIONS = [
  { themeMode: 'light', icon: 'fa-sun' },
  { themeMode: 'dark', icon: 'fa-moon' }
];

function expectListboxOptions(listbox: HTMLElement | null, selectedTheme: string) {
  expect(listbox).toBeTruthy();
  const options = listbox!.querySelectorAll<HTMLElement>('[role="option"]');
  expect(
    Array.from(options, (option) => [option.textContent.trim().toLowerCase(), option.getAttribute('aria-selected')])
  ).toEqual(THEME_OPTIONS.map(({ themeMode }) => [themeMode, String(themeMode === selectedTheme)]));
}

describe('DfTopNavQuickActionThemePicker', () => {
  @Component({
    template: ` <df-topnav-quick-action-theme-picker [themeOptions]="themeOptions" /> `,
    imports: [DfTopNavQuickActionThemePicker]
  })
  class HostComponent {
    readonly themeOptions = THEME_OPTIONS;
  }

  let fixture: ComponentFixture<HostComponent>;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockTopNav(), provideMockThemeService('light')]
    });
    fixture = TestBed.createComponent(HostComponent);
  });

  test('should create', async () => {
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });

  test('listbox should contain only option elements with aria-selected', async () => {
    await fixture.whenStable();
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('button[aria-label="Choose theme. Current theme is light"]')!
      .click();
    await fixture.whenStable();
    expectListboxOptions((fixture.nativeElement as HTMLElement).querySelector('[role="listbox"]'), 'light');
  });

  test('aria-selected should reflect the selected theme', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideMockTopNav(), provideMockThemeService('dark')]
    });
    fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('button[aria-label="Choose theme. Current theme is dark"]')!
      .click();
    await fixture.whenStable();
    expectListboxOptions((fixture.nativeElement as HTMLElement).querySelector('[role="listbox"]'), 'dark');
  });
});

describe('DfTopNavQuickActionThemePicker in drawer', () => {
  @Component({
    template: `
      <df-topnav-quick-actions>
        <df-topnav-quick-action-theme-picker [themeOptions]="themeOptions" />
      </df-topnav-quick-actions>
    `,
    imports: [DfTopNavQuickActions, DfTopNavQuickActionThemePicker]
  })
  class HostComponent {
    readonly themeOptions = THEME_OPTIONS;
    readonly quickActions = viewChild.required(DfTopNavQuickActions);
  }

  let fixture: ComponentFixture<HostComponent>;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockTopNav(), provideMockThemeService('light')]
    });
    overrideDrawer();
    fixture = TestBed.createComponent(HostComponent);
    vi.spyOn(fixture.componentInstance.quickActions() as any, 'isLg').mockReturnValue(false);
  });

  test('drawer listbox should contain only option elements with aria-selected', async () => {
    await fixture.whenStable();
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('.df-topnav-drawer-button[aria-label="Choose theme. Current theme is light"]')!
      .click();
    await fixture.whenStable();
    const listbox = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(
      '.df-topnav-quick-action-dropdown-drawer df-dropdown-window[role="listbox"]'
    );
    expectListboxOptions(listbox, 'light');
  });
});
