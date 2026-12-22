import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { AccessibilityTargetDirective, CatalogComponent, ComponentHostComponent } from '@a2ui/angular';
import { DfCard } from '@design-factory/angular/card';
import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';
import { DfTabsApi } from './df-tabs.api';
import { namedGroupRole } from './df-named-group-role';

type DfTabSetAlignment = 'start' | 'justified';
const TAB_ALIGNMENTS: readonly DfTabSetAlignment[] = ['start', 'justified'];
let nextTabId = 0;

/**
 * Design Factory renderer for the A2UI Tabs (1.0). Delegates to the real DF
 * tabset (`<df-tabset>` from @design-factory/angular/tabset), the same
 * delegation pattern as df-divider → @design-factory/angular/separator.
 *
 * Each A2UI tab (`{ title, child }`) becomes a `<df-tab>` whose `dfTabLabel`
 * template carries the title and whose `dfTabContent` template renders the child
 * via `a2ui-v09-component-host`. This stays a pure renderer: no layout wrapper,
 * the DF tabset owns the tablist markup, ARIA contract and panel transitions.
 *
 * Uses the DF-extended Tabs Api (see df-tabs.api.ts) to also map the DF-specific
 * optional `alignment` prop (→ DF tabset `alignment`) and `appearance` prop (`card` → tabset within a `df-card`), `z.enum`s that schema validation
 * restricts to the valid DF set; the clamp here is only a defensive guard.
 */
@Component({
  selector: 'df-a2ui-tabs',
  imports: [
    AccessibilityTargetDirective,
    DfCard,
    NgTemplateOutlet,
    DfTabSet,
    DfTab,
    DfTabLabel,
    DfTabContent,
    ComponentHostComponent
  ],
  template: `
    <ng-template #tabset>
      <df-tabset
        a2uiAccessibilityTarget
        [attr.role]="role()"
        [style.flex]="appearance() === 'card' ? null : weight()"
        [alignment]="alignment()"
        [aria-label]="label()"
        [(selected)]="selected"
      >
        @for (entry of keyedTabs(); track entry.key) {
          <df-tab [id]="entry.id">
            <ng-template dfTabLabel>{{ tabTitle(entry.tab) }}</ng-template>
            <ng-template dfTabContent>
              <a2ui-v09-component-host [componentKey]="entry.child" [surfaceId]="surfaceId()" />
            </ng-template>
          </df-tab>
        }
      </df-tabset>
    </ng-template>
    @if (appearance() === 'card') {
      <df-card [style.flex]="weight()"><ng-container [ngTemplateOutlet]="tabset" /></df-card>
    } @else {
      <ng-container [ngTemplateOutlet]="tabset" />
    }
  `
})
export class DfTabsComponent extends CatalogComponent<typeof DfTabsApi> {
  readonly tabs = computed(() => this.props()['tabs']?.value() ?? []);

  /** df-tabset clears `aria-label` on its host and names the inner tablist from its own input, so the label is bound there. */
  readonly label = computed(() => {
    const label = (this.props()['@accessibility']?.value() as { label?: unknown } | undefined)?.label;
    return typeof label === 'string' && label ? label : undefined;
  });

  readonly role = computed(() => namedGroupRole(this.props()));
  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);

  readonly alignment = computed<DfTabSetAlignment>(() => {
    const value = this.props()['alignment']?.value();
    return TAB_ALIGNMENTS.includes(value as DfTabSetAlignment) ? (value as DfTabSetAlignment) : 'start';
  });

  /** `card` is the "Within a card" flavor: the tabset sits in a `df-card`, whose border carries the weight. */
  readonly appearance = computed<'basic' | 'card'>(() =>
    this.props()['appearance']?.value() === 'card' ? 'card' : 'basic'
  );

  /** Selected tab id, owned here and passed to the tabset, so the selection never depends on the DOM identity of a df-tab. */
  protected readonly selected = signal<string | undefined>(undefined);

  private previous: { base: string; title: string; id: string }[] = [];

  /**
   * Tabs paired with a stable df-tab id, which is also the track key. An entry is identified by its child (id and
   * base path, since a template scope can resolve one child id to different content), never by its title, so a
   * title-only update (static or dynamic) keeps the df-tab mounted and only changes its label. Each entry takes
   * over the id of an entry of the previous render with the same child: first one with the same title (so
   * reorders of same-child entries follow the entry), then the remaining ones in order (so an edited title keeps
   * its tab). The selected id lives in `selected` and is bound to the tabset, so inserts, removals and reorders
   * keep the selected tab explicitly instead of relying on the track key.
   * shortcut: entries with the same child and the same title are matched by order, so reordering fully identical
   * duplicates moves the selection with the position; editing the title of one of several same-child entries
   * while also reordering them in the same update can swap their ids. They cannot be told apart by any means.
   */
  readonly keyedTabs = computed(() => {
    const tabs: Record<string, unknown>[] = this.tabs();
    const entries = tabs.map((tab, index) => {
      const child = this.tabChild(tab, index);
      const base = JSON.stringify(typeof child === 'string' ? child : [child.basePath, child.id]);
      return { tab, child, base, title: this.tabTitle(tab), id: '' };
    });
    const free = [...this.previous];
    const take = (entry: (typeof entries)[number], sameTitle: boolean) => {
      const at = free.findIndex((old) => old.base === entry.base && (!sameTitle || old.title === entry.title));
      if (at >= 0) {
        entry.id = free.splice(at, 1)[0].id;
      }
    };
    entries.forEach((entry) => take(entry, true));
    entries.filter((entry) => !entry.id).forEach((entry) => take(entry, false));
    entries.filter((entry) => !entry.id).forEach((entry) => (entry.id = `df-a2ui-tab-${nextTabId++}`));
    this.previous = entries.map(({ base, title, id }) => ({ base, title, id }));
    return entries.map((entry) => ({ ...entry, key: entry.id }));
  });

  tabTitle(tab: Record<string, unknown>): string {
    const title = tab['title'];
    return typeof title === 'string' ? title : '';
  }

  tabChild(tab: Record<string, unknown>, index: number): { id: string; basePath: string } | string {
    const child = tab['child'];
    if (child && typeof child === 'object' && 'id' in child) {
      return child as { id: string; basePath: string };
    }
    return typeof child === 'string' ? child : `tab-child-${index}`;
  }
}
