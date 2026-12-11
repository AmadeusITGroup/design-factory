import { Component, DestroyRef, inject, input, signal, viewChild, viewChildren } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DfTab, DfTabContent } from './tab';
import { DfTabSet, type DfTabSetCanSelect } from './tabset';
import { injectDfTabSetConfig, provideDfTabSetConfig } from './tabset.config';
import { DfTabSetOutlet } from './tabset-outlet';

@Component({ selector: 'test-tab-content', template: '' })
class TabContentProbe {
  readonly id = input.required<string>();
  readonly destroyed = vi.fn();

  constructor() {
    inject(DestroyRef).onDestroy(this.destroyed);
  }
}

type TestTab = {
  id: string;
  ariaLabel?: string;
  ariaDescribedBy?: string;
  disabled?: boolean;
  keepContent?: boolean;
  closable?: boolean;
};

@Component({
  imports: [DfTabSet, DfTab, DfTabContent, TabContentProbe],
  template: `
    <df-tabset
      [animated]="false"
      [selected]="selected()"
      (selectedChange)="selected.set($event); onSelectedChange($event)"
      [keepContent]="keepContent()"
      [canSelect]="canSelect()"
    >
      @for (tab of tabs(); track tab.id) {
        <df-tab
          [id]="tab.id"
          [label]="tab.id"
          [aria-label]="tab.ariaLabel"
          [aria-describedby]="tab.ariaDescribedBy"
          [disabled]="tab.disabled"
          [keepContent]="tab.keepContent"
          [closable]="tab.closable"
          (closeRequested)="onCloseRequested(tab.id)"
        >
          <ng-template dfTabContent><test-tab-content [id]="tab.id" /></ng-template>
        </df-tab>
      }
    </df-tabset>
  `
})
class TabSetHost {
  readonly component = viewChild.required(DfTabSet);
  readonly items = viewChildren(DfTab);
  readonly selected = signal<string | undefined>(undefined);
  readonly keepContent = signal(false);
  readonly canSelect = signal<DfTabSetCanSelect | undefined>(undefined);
  readonly tabs = signal<TestTab[]>([
    { id: 'history', disabled: true },
    { id: 'summary' },
    { id: 'details' },
    { id: 'more' }
  ]);
  readonly onSelectedChange = vi.fn();
  readonly onCloseRequested = vi.fn();
}

function contentProbes(fixture: ComponentFixture<TabSetHost>): TabContentProbe[] {
  return fixture.debugElement.queryAll(By.directive(TabContentProbe)).map((element) => element.componentInstance);
}

@Component({
  imports: [DfTabSet, DfTab, DfTabContent, DfTabSetOutlet],
  template: `
    @if (showTabs()) {
      <df-tabset [animated]="false" [panelOutlet]="outlet">
        <df-tab id="summary" label="Summary">
          <ng-template dfTabContent>Summary</ng-template>
        </df-tab>
      </df-tabset>
    }
    <df-tabset-outlet #outlet />
  `
})
class TabSetOutletHost {
  readonly showTabs = signal(true);
  readonly outlet = viewChild.required(DfTabSetOutlet);
}

@Component({
  imports: [DfTabSet, DfTab, DfTabContent],
  template: `
    <df-tabset [animated]="false">
      <df-tab label="Summary">
        <ng-template dfTabContent>Record summary.</ng-template>
      </df-tab>
      <df-tab label="Details">
        <ng-template dfTabContent>Record details.</ng-template>
      </df-tab>
    </df-tabset>
  `
})
class TabSetOptionalIdsHost {
  readonly items = viewChildren(DfTab);
}

describe('DfTab IDs', () => {
  it('selects and displays the first tab without IDs or a selection binding', async () => {
    const fixture = TestBed.createComponent(TabSetOptionalIdsHost);
    await fixture.whenStable();

    expect(fixture.componentInstance.items().map((tab) => tab.isSelected())).toEqual([true, false]);
    const panel = (fixture.nativeElement as HTMLElement).querySelector('[role="tabpanel"]:not([hidden])');
    expect(panel?.textContent?.trim()).toBe('Record summary.');
  });

  it('uses the supplied ID for the tab and external panel associations', async () => {
    const fixture = TestBed.createComponent(TabSetOutletHost);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const tab = root.querySelector<HTMLElement>('[role="tab"]')!;
    const panel = root.querySelector<HTMLElement>('[role="tabpanel"]')!;

    expect(tab.id).toBe('summary');
    expect(root.querySelectorAll('#summary')).toHaveLength(1);
    expect(tab.getAttribute('aria-controls')).toBe('summary-panel');
    expect(panel.id).toBe('summary-panel');
    expect(panel.getAttribute('aria-labelledby')).toBe('summary');
  });
});

describe('DfTabSet initial selection', () => {
  it.each([
    { description: 'starts on the requested tab', selected: 'details', expected: 'details' },
    { description: 'picks the first enabled tab when no selection is given', selected: undefined, expected: 'summary' },
    {
      description: 'picks the first enabled tab when the requested ID does not exist',
      selected: 'unknown',
      expected: 'summary'
    },
    {
      description: 'picks the first enabled tab when the requested tab is disabled',
      selected: 'history',
      expected: 'summary'
    }
  ])('$description', async ({ selected, expected }) => {
    const fixture = TestBed.createComponent(TabSetHost);
    const tabset = fixture.componentInstance;
    const guard = vi.fn(() => false);
    tabset.selected.set(selected);
    tabset.canSelect.set(guard);
    await fixture.whenStable();

    expect(tabset.selected()).toBe(expected);
    expect(contentProbes(fixture).map((content) => content.id())).toEqual([expected]);
    expect(guard).not.toHaveBeenCalled();
  });
});

describe('DfTabSet', () => {
  let fixture: ComponentFixture<TabSetHost>;
  let tabset: TabSetHost;

  beforeEach(async () => {
    fixture = TestBed.createComponent(TabSetHost);
    tabset = fixture.componentInstance;
    await fixture.whenStable();
    tabset.onSelectedChange.mockClear();
  });

  function tabButton(id: string): HTMLButtonElement {
    return fixture.debugElement
      .queryAll(By.css('button'))
      .find((element) => element.nativeElement.textContent.trim() === id)!.nativeElement;
  }

  it('updates and clears the accessible name without changing the visible label', async () => {
    const button = tabButton('summary');
    expect(button.getAttribute('aria-label')).toBeNull();

    for (const ariaLabel of ['Summary for this record', 'Summary for another record', undefined]) {
      tabset.tabs.update((tabs) => tabs.map((tab) => (tab.id === 'summary' ? { ...tab, ariaLabel } : tab)));
      await fixture.whenStable();

      expect(button.getAttribute('aria-label')).toBe(ariaLabel ?? null);
      expect(button.textContent?.trim()).toBe('summary');
    }
  });

  it('forwards, updates and clears description references on the tab button', async () => {
    const button = tabButton('summary');
    const declaration = fixture.debugElement.queryAll(By.directive(DfTab))[1].nativeElement as HTMLElement;
    expect(button.getAttribute('aria-describedby')).toBeNull();

    for (const ariaDescribedBy of ['close-help', 'close-help confirmation-help', undefined]) {
      tabset.tabs.update((tabs) => tabs.map((tab) => (tab.id === 'summary' ? { ...tab, ariaDescribedBy } : tab)));
      await fixture.whenStable();

      expect(button.getAttribute('aria-describedby')).toBe(ariaDescribedBy ?? null);
      expect(declaration.hasAttribute('aria-describedby')).toBe(false);
      expect(button.textContent?.trim()).toBe('summary');
    }
  });

  describe('selection', () => {
    it('picks another tab when the selected tab is disabled or removed', async () => {
      tabset.tabs.update((tabs) =>
        tabs.map((tab) => ({ ...tab, disabled: tab.id !== 'details' && tab.id !== 'more' }))
      );
      await fixture.whenStable();
      expect(tabset.selected()).toBe('details');

      tabset.tabs.update((tabs) => tabs.filter((tab) => tab.id !== 'details'));
      await fixture.whenStable();
      expect(tabset.selected()).toBe('more');

      tabset.tabs.update((tabs) => tabs.map((tab) => ({ ...tab, disabled: true })));
      await fixture.whenStable();
      expect(tabset.selected()).toBeUndefined();

      tabset.tabs.set([]);
      await fixture.whenStable();
      expect(tabset.selected()).toBeUndefined();
    });

    it('selects a tab when tabs arrive later', async () => {
      tabset.tabs.set([]);
      await fixture.whenStable();
      expect(tabset.selected()).toBeUndefined();

      tabset.tabs.set([{ id: 'new' }]);
      await fixture.whenStable();
      expect(tabset.selected()).toBe('new');
    });

    it('accepts programmatic selection and emits once when the user picks a different tab', async () => {
      tabset.selected.set('details');
      await fixture.whenStable();

      expect(tabset.component().selected()).toBe('details');
      expect(tabset.items().map((tab) => tab.isSelected())).toEqual([false, false, true, false]);
      expect(tabset.onSelectedChange).not.toHaveBeenCalled();

      tabButton('summary').click();
      await fixture.whenStable();
      expect(tabset.selected()).toBe('summary');
      expect(tabset.items().map((tab) => tab.isSelected())).toEqual([false, true, false, false]);
      expect(tabset.onSelectedChange).toHaveBeenCalledExactlyOnceWith('summary');

      tabButton('summary').click();
      await fixture.whenStable();
      expect(tabset.onSelectedChange).toHaveBeenCalledTimes(1);
    });
  });

  describe('close', () => {
    it('exposes the Delete shortcut only while the tab is enabled and closable', async () => {
      const button = tabButton('summary');
      expect(button.getAttribute('aria-keyshortcuts')).toBeNull();

      for (const state of [
        { closable: true, disabled: false, shortcut: 'Delete' },
        { closable: true, disabled: true, shortcut: null },
        { closable: true, disabled: false, shortcut: 'Delete' },
        { closable: false, disabled: false, shortcut: null }
      ]) {
        tabset.tabs.update((tabs) =>
          tabs.map((tab) =>
            tab.id === 'summary' ? { ...tab, closable: state.closable, disabled: state.disabled } : tab
          )
        );
        await fixture.whenStable();

        expect(button.getAttribute('aria-keyshortcuts')).toBe(state.shortcut);
      }
    });

    it('requests closing without selecting the tab, and stays silent while the tab is disabled', async () => {
      tabset.tabs.update((tabs) => tabs.map((tab) => ({ ...tab, closable: true })));
      await fixture.whenStable();
      const clickClose = (id: string) => tabButton(id).querySelector<HTMLElement>('.df-tabset-close')!.click();

      clickClose('details');
      await fixture.whenStable();
      expect(tabset.onCloseRequested).toHaveBeenCalledExactlyOnceWith('details');
      expect(tabset.selected()).toBe('summary');
      expect(tabset.onSelectedChange).not.toHaveBeenCalled();

      clickClose('history');
      await fixture.whenStable();
      expect(tabset.onCloseRequested).toHaveBeenCalledTimes(1);
    });
  });

  describe('content retention', () => {
    it('creates content on first visit and starts fresh when returning by default', async () => {
      const [summary] = contentProbes(fixture);
      expect(contentProbes(fixture).map((content) => content.id())).toEqual(['summary']);

      tabset.selected.set('details');
      await fixture.whenStable();
      const [details] = contentProbes(fixture);
      expect(details.id()).toBe('details');
      expect(summary.destroyed).toHaveBeenCalledTimes(1);

      tabset.selected.set('summary');
      await fixture.whenStable();
      expect(contentProbes(fixture).map((content) => content.id())).toEqual(['summary']);
      expect(contentProbes(fixture)[0]).not.toBe(summary);
      expect(details.destroyed).toHaveBeenCalledTimes(1);
    });

    it('keeps visited content with keepContent, without creating the other tabs early', async () => {
      tabset.keepContent.set(true);
      await fixture.whenStable();
      const [summary] = contentProbes(fixture);
      expect(contentProbes(fixture)).toHaveLength(1);

      tabset.selected.set('details');
      await fixture.whenStable();
      const retained = contentProbes(fixture);
      expect(retained.map((content) => content.id())).toEqual(['summary', 'details']);

      tabset.selected.set('summary');
      await fixture.whenStable();
      expect(contentProbes(fixture)).toEqual(retained);
      expect(contentProbes(fixture)[0]).toBe(summary);
      expect(summary.destroyed).not.toHaveBeenCalled();
    });

    it.each([
      { keepContent: false, override: true, retained: true },
      { keepContent: true, override: false, retained: false }
    ])(
      'uses tab keepContent=$override instead of tabset keepContent=$keepContent',
      async ({ keepContent, override, retained }) => {
        tabset.keepContent.set(keepContent);
        tabset.tabs.update((tabs) =>
          tabs.map((tab) => ({ ...tab, keepContent: tab.id === 'summary' ? override : undefined }))
        );
        await fixture.whenStable();
        const [summary] = contentProbes(fixture);

        tabset.selected.set('details');
        await fixture.whenStable();
        expect(contentProbes(fixture).includes(summary)).toBe(retained);
        expect(summary.destroyed).toHaveBeenCalledTimes(retained ? 0 : 1);
      }
    );

    it('cleans up kept content when keepContent is turned off or the tab is removed', async () => {
      tabset.keepContent.set(true);
      tabset.tabs.update((tabs) =>
        tabs.map((tab) => ({ ...tab, keepContent: tab.id === 'summary' ? true : undefined }))
      );
      await fixture.whenStable();
      const [summary] = contentProbes(fixture);
      tabset.selected.set('details');
      await fixture.whenStable();
      const details = contentProbes(fixture).find((content) => content.id() === 'details')!;
      tabset.selected.set('more');
      await fixture.whenStable();

      tabset.keepContent.set(false);
      await fixture.whenStable();
      expect(details.destroyed).toHaveBeenCalledTimes(1);
      expect(summary.destroyed).not.toHaveBeenCalled();

      tabset.tabs.update((tabs) => tabs.filter((tab) => tab.id !== 'summary'));
      await fixture.whenStable();
      expect(summary.destroyed).toHaveBeenCalledTimes(1);
      expect(contentProbes(fixture).map((content) => content.id())).toEqual(['more']);
    });
  });

  describe('canSelect', () => {
    it.each([true, false])('switches tabs only when the guard says yes (returned %s)', async (allowed) => {
      const guard = vi.fn(() => allowed);
      tabset.canSelect.set(guard);
      await fixture.whenStable();

      tabButton('details').click();
      await fixture.whenStable();
      expect(guard).toHaveBeenCalledExactlyOnceWith({ current: 'summary', next: 'details' });
      expect(tabset.selected()).toBe(allowed ? 'details' : 'summary');
      expect(tabset.onSelectedChange).toHaveBeenCalledTimes(allowed ? 1 : 0);
    });

    it.each([true, false])('ignores another request while the guard is pending (resolved to %s)', async (allowed) => {
      let resolve!: (allowed: boolean) => void;
      const decision = new Promise<boolean>((done) => (resolve = done));
      const guard = vi.fn(() => decision);
      tabset.canSelect.set(guard);
      await fixture.whenStable();

      tabButton('details').click();
      tabButton('more').click();
      await fixture.whenStable();
      expect(guard).toHaveBeenCalledExactlyOnceWith({ current: 'summary', next: 'details' });
      expect(tabset.selected()).toBe('summary');
      expect(tabset.onSelectedChange).not.toHaveBeenCalled();

      resolve(allowed);
      await decision;
      await fixture.whenStable();
      expect(tabset.selected()).toBe(allowed ? 'details' : 'summary');
      expect(tabset.onSelectedChange).toHaveBeenCalledTimes(allowed ? 1 : 0);
    });

    it.each(['throw', 'reject'])(
      'stays on the current tab if the guard fails, then allows a retry (%s)',
      async (failure) => {
        tabset.canSelect.set(() => {
          const error = new Error('Guard failed');
          if (failure === 'throw') {
            throw error;
          }
          return Promise.reject(error);
        });
        await fixture.whenStable();

        tabButton('details').click();
        await fixture.whenStable();
        expect(tabset.selected()).toBe('summary');
        expect(tabset.onSelectedChange).not.toHaveBeenCalled();

        tabset.canSelect.set(() => true);
        await fixture.whenStable();
        tabButton('details').click();
        await fixture.whenStable();
        expect(tabset.selected()).toBe('details');
      }
    );

    it('skips the guard for programmatic selection and clicks on the current tab', async () => {
      const guard = vi.fn(() => false);
      tabset.canSelect.set(guard);
      await fixture.whenStable();
      tabset.selected.set('details');
      await fixture.whenStable();
      tabButton('details').click();
      await fixture.whenStable();

      expect(tabset.selected()).toBe('details');
      expect(guard).not.toHaveBeenCalled();
    });

    it.each([
      'another tab was selected',
      'the requested tab was removed',
      'the requested tab was disabled',
      'the tabset was destroyed'
    ])('does not apply the guard result if %s while waiting', async (change) => {
      let resolve!: (allowed: boolean) => void;
      const decision = new Promise<boolean>((done) => (resolve = done));
      tabset.canSelect.set(() => decision);
      await fixture.whenStable();
      tabButton('details').click();
      await fixture.whenStable();

      switch (change) {
        case 'another tab was selected':
          tabset.selected.set('more');
          break;
        case 'the requested tab was removed':
          tabset.tabs.update((tabs) => tabs.filter((tab) => tab.id !== 'details'));
          break;
        case 'the requested tab was disabled':
          tabset.tabs.update((tabs) => tabs.map((tab) => ({ ...tab, disabled: tab.disabled || tab.id === 'details' })));
          break;
        case 'the tabset was destroyed':
          fixture.destroy();
          break;
      }
      await fixture.whenStable();
      const selected = tabset.selected();
      tabset.onSelectedChange.mockClear();
      resolve(true);
      await decision;
      await fixture.whenStable();

      expect(tabset.selected()).toBe(selected);
      expect(tabset.onSelectedChange).not.toHaveBeenCalled();
    });
  });
});

describe('DfTabSet configuration', () => {
  it('enables animations by default', async () => {
    const fixture = TestBed.createComponent(DfTabSet);
    await fixture.whenStable();

    // Read the effective value, as the input alone excludes inherited configuration.
    expect(fixture.componentInstance['animationEnabled']()).toBe(true);
  });

  it('lets the animated input override configuration, then falls back when cleared', async () => {
    TestBed.configureTestingModule({ providers: [provideDfTabSetConfig({ animated: false })] });
    const fixture = TestBed.createComponent(DfTabSet);
    await fixture.whenStable();
    expect(fixture.componentInstance['animationEnabled']()).toBe(false);

    fixture.componentRef.setInput('animated', true);
    await fixture.whenStable();
    expect(fixture.componentInstance['animationEnabled']()).toBe(true);

    fixture.componentRef.setInput('animated', undefined);
    await fixture.whenStable();
    expect(fixture.componentInstance['animationEnabled']()).toBe(false);
  });

  it('picks up configuration changes and restores the provided value when cleared', async () => {
    TestBed.configureTestingModule({ providers: [provideDfTabSetConfig({ animated: false })] });
    const config = TestBed.runInInjectionContext(() => injectDfTabSetConfig());
    const fixture = TestBed.createComponent(DfTabSet);
    await fixture.whenStable();

    config.set({ animated: true });
    await fixture.whenStable();
    expect(fixture.componentInstance['animationEnabled']()).toBe(true);

    config.set({});
    await fixture.whenStable();
    expect(fixture.componentInstance['animationEnabled']()).toBe(false);
  });
});

describe('DfTabSetOutlet', () => {
  it('clears the outlet when the tabset is removed', async () => {
    const fixture = TestBed.createComponent(TabSetOutletHost);
    const tabset = fixture.componentInstance;
    await fixture.whenStable();
    expect(tabset.outlet().content()).not.toBeNull();

    tabset.showTabs.set(false);
    await fixture.whenStable();
    expect(tabset.outlet().content()).toBeNull();
  });
});
