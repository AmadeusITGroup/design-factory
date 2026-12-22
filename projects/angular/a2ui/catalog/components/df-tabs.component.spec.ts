import { beforeAll, describe, expect, it, vi } from 'vitest';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { A2uiRendererService, A2UI_RENDERER_CONFIG, type BoundProperty } from '@a2ui/angular';
import { DfTabsComponent } from './df-tabs.component';

const TESTBED_INIT_SYMBOL = Symbol.for('@angular/cli/testbed-setup');
beforeAll(() => {
  if (!(globalThis as Record<symbol, unknown>)[TESTBED_INIT_SYMBOL]) {
    getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  }
});

function boundProperty<T>(value: T, onUpdate: (v: T) => void = () => {}): BoundProperty<T> {
  return { value: signal(value), raw: value, onUpdate };
}

const TWO_TABS = [
  { title: 'First', child: 'comp-a' },
  { title: 'Second', child: 'comp-b' }
];

function createTabs(props: Record<string, unknown>) {
  TestBed.configureTestingModule({
    providers: [A2uiRendererService, { provide: A2UI_RENDERER_CONFIG, useValue: { catalogs: [] } }]
  });
  const fixture = TestBed.createComponent(DfTabsComponent);
  fixture.componentRef.setInput('surfaceId', 'surf1');
  fixture.componentRef.setInput('componentId', 'tabs1');
  fixture.componentRef.setInput('props', props);
  return fixture;
}

async function renderTabs(props: Record<string, unknown>) {
  const fixture = createTabs(props);
  await fixture.whenStable();
  return fixture;
}

describe('DfTabsComponent', () => {
  it('renders a df-tabset with one df-tab per entry', async () => {
    const fixture = await renderTabs({ tabs: boundProperty(TWO_TABS) });

    // Delegates to the real DF tabset element.
    const tabset = fixture.debugElement.query(By.css('df-tabset'));
    expect(tabset).toBeTruthy();
    const tabs = fixture.debugElement.queryAll(By.css('df-tab'));
    expect(tabs.length).toBe(2);
    // DF tabset renders a real ARIA tablist with one tab button per entry.
    const list = fixture.debugElement.query(By.css('.df-tabset-list'));
    expect((list.nativeElement as HTMLElement).getAttribute('role')).toBe('tablist');
  });

  it('renders tab titles as DF tab buttons carrying the ARIA tab contract', async () => {
    const fixture = await renderTabs({ tabs: boundProperty(TWO_TABS) });

    const triggers = fixture.debugElement.queryAll(By.css('button.df-tabset-tab[role="tab"]'));
    expect(triggers.length).toBe(2);
    expect(triggers[0].nativeElement.textContent.trim()).toBe('First');
    expect(triggers[1].nativeElement.textContent.trim()).toBe('Second');
    // The first enabled tab is selected by default.
    expect((triggers[0].nativeElement as HTMLElement).getAttribute('aria-selected')).toBe('true');
  });

  it('tabTitle returns empty string for missing title', () => {
    const fixture = createTabs({ tabs: boundProperty([]) });
    expect(fixture.componentInstance.tabTitle({})).toBe('');
  });

  it('tabChild returns the child string id directly', () => {
    const fixture = createTabs({ tabs: boundProperty([]) });
    expect(fixture.componentInstance.tabChild({ child: 'my-comp' }, 0)).toBe('my-comp');
  });

  it('maps the DF-extended alignment prop onto the df-tabset, clamping unknown values', async () => {
    const fixture = await renderTabs({ tabs: boundProperty(TWO_TABS), alignment: boundProperty('justified') });

    expect(fixture.componentInstance.alignment()).toBe('justified');
    // DF tabset reflects justified alignment on its list element.
    const list = fixture.debugElement.query(By.css('.df-tabset-list'));
    expect((list.nativeElement as HTMLElement).classList.contains('df-tabset-justified')).toBe(true);
  });

  it('falls back to start alignment when omitted or unknown', () => {
    const fixture = createTabs({ tabs: boundProperty(TWO_TABS), alignment: boundProperty('sideways') });
    expect(fixture.componentInstance.alignment()).toBe('start');
  });

  it('renders the basic appearance without a card by default', async () => {
    const fixture = await renderTabs({ tabs: boundProperty(TWO_TABS) });

    expect(fixture.componentInstance.appearance()).toBe('basic');
    expect(fixture.debugElement.query(By.css('df-card'))).toBeNull();
    expect(fixture.debugElement.query(By.css('df-tabset'))).toBeTruthy();
  });

  it('places the tabset within a df-card for the card appearance, with the weight on the card', async () => {
    const fixture = await renderTabs({
      tabs: boundProperty(TWO_TABS),
      appearance: boundProperty('card'),
      weight: boundProperty(2)
    });

    const card = fixture.debugElement.query(By.css('df-card')).nativeElement as HTMLElement;
    const tabset = card.querySelector('df-tabset') as HTMLElement;
    expect(tabset).toBeTruthy();
    expect(card.style.flex).toContain('2');
    expect(tabset.style.flex).toBe('');
    expect(card.querySelectorAll('button[role="tab"]').length).toBe(2);
  });

  it('keeps the selected tab when updateComponents supplies fresh tab objects', async () => {
    const fixture = await renderTabs({ tabs: boundProperty(TWO_TABS) });

    const triggers = () => fixture.debugElement.queryAll(By.css('button.df-tabset-tab[role="tab"]'));
    (triggers()[1].nativeElement as HTMLElement).click();
    await fixture.whenStable();
    expect(triggers()[1].nativeElement.getAttribute('aria-selected')).toBe('true');

    fixture.componentRef.setInput('props', { tabs: boundProperty(TWO_TABS.map((tab) => ({ ...tab }))) });
    await fixture.whenStable();
    expect(triggers().length).toBe(2);
    expect(triggers()[0].nativeElement.getAttribute('aria-selected')).toBe('false');
    expect(triggers()[1].nativeElement.getAttribute('aria-selected')).toBe('true');
  });

  it('keeps the selected tab when an earlier tab is inserted before it', async () => {
    const fixture = await renderTabs({ tabs: boundProperty(TWO_TABS) });

    const triggers = () => fixture.debugElement.queryAll(By.css('button.df-tabset-tab[role="tab"]'));
    (triggers()[1].nativeElement as HTMLElement).click();
    await fixture.whenStable();

    fixture.componentRef.setInput('props', {
      tabs: boundProperty([{ title: 'New', child: 'comp-x' }, ...TWO_TABS.map((tab) => ({ ...tab }))])
    });
    await fixture.whenStable();
    expect(triggers().map((t) => t.nativeElement.textContent.trim())).toEqual(['New', 'First', 'Second']);
    expect(triggers()[2].nativeElement.getAttribute('aria-selected')).toBe('true');
    expect(triggers()[0].nativeElement.getAttribute('aria-selected')).toBe('false');
  });

  it('renders two tabs that reference the same child without duplicate keys', async () => {
    const errors: unknown[][] = [];
    const spy = vi.spyOn(console, 'error').mockImplementation((...args) => void errors.push(args));
    const tabs = [
      { title: 'First', child: 'body' },
      { title: 'Second', child: 'body' }
    ];
    const fixture = await renderTabs({ tabs: boundProperty(tabs) });

    const triggers = () => fixture.debugElement.queryAll(By.css('button.df-tabset-tab[role="tab"]'));
    expect(triggers().length).toBe(2);
    const keys = fixture.componentInstance.keyedTabs().map((entry) => entry.key);
    expect(new Set(keys).size).toBe(2);
    (triggers()[1].nativeElement as HTMLElement).click();
    await fixture.whenStable();
    expect(triggers()[1].nativeElement.getAttribute('aria-selected')).toBe('true');
    spy.mockRestore();
    expect(errors.flat().filter((e) => String(e).includes('NG0955'))).toEqual([]);
  });

  it('keeps the selected tab when same-child tabs are reordered or one is removed', async () => {
    const tabs = [
      { title: 'First', child: 'body' },
      { title: 'Second', child: 'body' }
    ];
    const fixture = await renderTabs({ tabs: boundProperty(tabs) });

    const triggers = () => fixture.debugElement.queryAll(By.css('button.df-tabset-tab[role="tab"]'));
    const selectedTitle = () =>
      triggers()
        .find((t) => t.nativeElement.getAttribute('aria-selected') === 'true')
        ?.nativeElement.textContent.trim();
    (triggers()[1].nativeElement as HTMLElement).click();
    await fixture.whenStable();
    expect(selectedTitle()).toBe('Second');

    fixture.componentRef.setInput('props', { tabs: boundProperty([...tabs].reverse().map((tab) => ({ ...tab }))) });
    await fixture.whenStable();
    expect(triggers().map((t) => t.nativeElement.textContent.trim())).toEqual(['Second', 'First']);
    expect(selectedTitle()).toBe('Second');

    fixture.componentRef.setInput('props', { tabs: boundProperty([{ ...tabs[1] }]) });
    await fixture.whenStable();
    expect(triggers().map((t) => t.nativeElement.textContent.trim())).toEqual(['Second']);
    expect(selectedTitle()).toBe('Second');
  });

  describe('selection across updates', () => {
    async function setup(tabs: { title: string; child: string }[]) {
      const fixture = await renderTabs({ tabs: boundProperty(tabs) });
      const triggers = () => fixture.debugElement.queryAll(By.css('button.df-tabset-tab[role="tab"]'));
      const titles = () => triggers().map((t) => (t.nativeElement as HTMLElement).textContent?.trim());
      const selectedTitle = () =>
        triggers()
          .find((t) => t.nativeElement.getAttribute('aria-selected') === 'true')
          ?.nativeElement.textContent.trim();
      const panel = () =>
        fixture.debugElement.query(By.css('[role="tabpanel"][aria-labelledby="' + selectedId() + '"]'))?.nativeElement;
      const selectedId = () =>
        fixture.debugElement.query(By.css('[role="tab"][aria-selected="true"]'))?.nativeElement.id;
      const update = async (next: { title: string; child: string }[]) => {
        fixture.componentRef.setInput('props', { tabs: boundProperty(next.map((tab) => ({ ...tab }))) });
        await fixture.whenStable();
      };
      const select = async (index: number) => {
        (triggers()[index].nativeElement as HTMLElement).click();
        await fixture.whenStable();
      };
      return { fixture, titles, selectedTitle, panel, update, select };
    }

    const THREE = [
      { title: 'A', child: 'ca' },
      { title: 'B', child: 'cb' },
      { title: 'C', child: 'cc' }
    ];

    it('keeps the selected tab and its panel when an earlier tab is removed', async () => {
      const t = await setup(THREE);
      await t.select(2);
      const panel = t.panel();
      await t.update([THREE[1], THREE[2]]);
      expect(t.titles()).toEqual(['B', 'C']);
      expect(t.selectedTitle()).toBe('C');
      expect(t.panel()).toBe(panel);
    });

    it('keeps the selected tab and its panel when tabs are reordered', async () => {
      const t = await setup(THREE);
      await t.select(1);
      const panel = t.panel();
      await t.update([THREE[2], THREE[1], THREE[0]]);
      expect(t.titles()).toEqual(['C', 'B', 'A']);
      expect(t.selectedTitle()).toBe('B');
      expect(t.panel()).toBe(panel);
    });

    it('keeps the selected tab and its panel when only its title changes', async () => {
      const t = await setup(TWO_TABS);
      await t.select(1);
      const panel = t.panel();
      await t.update([TWO_TABS[0], { title: 'Renamed', child: 'comp-b' }]);
      expect(t.titles()).toEqual(['First', 'Renamed']);
      expect(t.selectedTitle()).toBe('Renamed');
      expect(t.panel()).toBe(panel);
    });

    it('keeps the selected tab and its panel when a dynamic title binding changes', async () => {
      const tabs = signal<{ title: string; child: string }[]>(TWO_TABS);
      const fixture = await renderTabs({ tabs: { value: tabs, raw: TWO_TABS, onUpdate: () => {} } });
      const triggers = () => fixture.debugElement.queryAll(By.css('button.df-tabset-tab[role="tab"]'));
      (triggers()[1].nativeElement as HTMLElement).click();
      await fixture.whenStable();
      const panelOf = () =>
        fixture.debugElement.query(
          By.css('[role="tabpanel"][aria-labelledby="' + triggers()[1].nativeElement.id + '"]')
        ).nativeElement;
      const panel = panelOf();

      tabs.set([TWO_TABS[0], { title: 'Live', child: 'comp-b' }]);
      await fixture.whenStable();
      expect(triggers()[1].nativeElement.textContent.trim()).toBe('Live');
      expect(triggers()[1].nativeElement.getAttribute('aria-selected')).toBe('true');
      expect(panelOf()).toBe(panel);
    });

    it('follows the selected entry among same-child tabs on insert, reorder and title edit', async () => {
      const same = [
        { title: 'One', child: 'body' },
        { title: 'Two', child: 'body' }
      ];
      const t = await setup(same);
      await t.select(1);
      await t.update([{ title: 'Zero', child: 'body' }, ...same]);
      expect(t.selectedTitle()).toBe('Two');
      await t.update([same[1], same[0]]);
      expect(t.titles()).toEqual(['Two', 'One']);
      expect(t.selectedTitle()).toBe('Two');
      await t.update([{ title: 'Two renamed', child: 'body' }, same[0]]);
      expect(t.selectedTitle()).toBe('Two renamed');
    });
  });

  it('names the inner tablist from the @accessibility label', async () => {
    const fixture = await renderTabs({
      tabs: boundProperty(TWO_TABS),
      '@accessibility': boundProperty({ label: 'Trip sections' })
    });

    const list = fixture.debugElement.query(By.css('[role="tablist"]')).nativeElement as HTMLElement;
    expect(list.getAttribute('aria-label')).toBe('Trip sections');
  });
});
