import { Component, computed, inject } from '@angular/core';
import {
  A2uiRendererService,
  AccessibilityTargetDirective,
  CatalogComponent,
  ComponentHostComponent
} from '@a2ui/angular';
import type { Child } from '@a2ui/angular';
import { DataContext } from '@a2ui/web_core';
import type { Action } from '@a2ui/web_core/v1_0';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemInteractive,
  DfAccordionItemInteractiveSection,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfButton } from '@design-factory/angular/button';
import { AccordionApi } from './df-accordion.api';
import { namedGroupRole } from './df-named-group-role';

type AccordionItem = {
  id?: unknown;
  title?: unknown;
  child?: unknown;
  subtitle?: unknown;
  expanded?: unknown;
  disabled?: unknown;
  iconClass?: unknown;
  number?: unknown;
  headerAction?: unknown;
};

type HeaderAction = { label: string; action: Action };

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

@Component({
  selector: 'df-a2ui-accordion',
  imports: [
    AccessibilityTargetDirective,
    DfAccordion,
    DfAccordionItem,
    DfAccordionItemBody,
    DfAccordionItemInteractive,
    DfAccordionItemInteractiveSection,
    DfAccordionItemTitle,
    DfButton,
    ComponentHostComponent
  ],
  template: `
    <df-accordion
      a2uiAccessibilityTarget
      [attr.role]="role()"
      [style.flex]="weight()"
      [closeOthers]="closeOthers()"
      [size]="size()"
      [arrowPosition]="arrowPosition()"
      [addon]="addon()"
      [subtitleType]="subtitleType()"
      [separator]="separator()"
      [itemHeadingLevel]="itemHeadingLevel()"
    >
      @for (item of items(); track itemId(item, $index); let index = $index) {
        @if (itemHeaderAction(item); as headerAction) {
          <df-accordion-item-interactive
            [destroyOnHide]="false"
            [expanded]="itemExpanded(item)"
            [disabled]="itemDisabled(item)"
            [subtitle]="itemSubtitle(item)"
            [iconClass]="itemIconClass(item)"
            [number]="itemNumber(item) ?? ''"
            (expandedChange)="handleExpandedChange(item, index, $event)"
          >
            <ng-template dfAccordionItemTitle>{{ itemTitle(item) }}</ng-template>
            <ng-template dfAccordionItemInteractiveSection>
              <button
                dfButton
                appearance="outline"
                [disabled]="itemDisabled(item)"
                (click)="handleHeaderAction(item, index)"
              >
                {{ headerAction.label }}
              </button>
            </ng-template>
            <ng-template dfAccordionItemBody>
              @if (itemChild(item); as child) {
                <a2ui-v09-component-host [componentKey]="child" [surfaceId]="surfaceId()" />
              }
            </ng-template>
          </df-accordion-item-interactive>
        } @else {
          <df-accordion-item
            [destroyOnHide]="false"
            [expanded]="itemExpanded(item)"
            [disabled]="itemDisabled(item)"
            [subtitle]="itemSubtitle(item)"
            [iconClass]="itemIconClass(item)"
            [number]="itemNumber(item)"
            (expandedChange)="handleExpandedChange(item, index, $event)"
          >
            <ng-template dfAccordionItemTitle>{{ itemTitle(item) }}</ng-template>
            <ng-template dfAccordionItemBody>
              @if (itemChild(item); as child) {
                <a2ui-v09-component-host [componentKey]="child" [surfaceId]="surfaceId()" />
              }
            </ng-template>
          </df-accordion-item>
        }
      }
    </df-accordion>
  `
})
export class DfAccordionComponent extends CatalogComponent<typeof AccordionApi> {
  private readonly rendererService = inject(A2uiRendererService);

  readonly surface = computed(() => this.rendererService.surfaceGroup.getSurface(this.surfaceId()));
  readonly items = computed(() => (this.props()['items']?.value() as AccordionItem[] | undefined) ?? []);
  readonly closeOthers = computed(() => (this.props()['closeOthers']?.value() as boolean | undefined) ?? false);
  readonly size = computed(() => this.props()['size']?.value() as 'sm' | 'md' | 'lg' | undefined);
  readonly arrowPosition = computed(() => this.props()['arrowPosition']?.value() as 'start' | 'end' | undefined);
  readonly addon = computed(() => this.props()['addon']?.value() as 'none' | 'icon' | 'number' | undefined);
  readonly subtitleType = computed(
    () => this.props()['subtitleType']?.value() as 'none' | 'inline' | 'block' | undefined
  );
  readonly separator = computed(() => (this.props()['separator']?.value() as boolean | undefined) ?? false);
  readonly itemHeadingLevel = computed(() => this.resolvedHeadingLevel(this.props()['itemHeadingLevel']?.value()));
  readonly role = computed(() => namedGroupRole(this.props()));
  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);

  itemId(item: AccordionItem, index: number): string {
    return this.resolvedText(item.id) ?? `accordion-item-${index}`;
  }

  itemTitle(item: AccordionItem): string {
    return this.resolvedText(item.title) ?? '';
  }

  itemChild(item: AccordionItem): Child | undefined {
    // The binder resolves a nested `child` to a Child reference; a plain id is still accepted.
    const child = item.child;
    if (typeof child === 'string') return { id: child, basePath: this.dataContextPath() };
    return child && typeof child === 'object' && 'id' in child ? (child as Child) : undefined;
  }

  itemSubtitle(item: AccordionItem): string | undefined {
    return this.resolvedText(item.subtitle);
  }

  itemExpanded(item: AccordionItem): boolean {
    return this.resolvedBoolean(item.expanded);
  }

  itemDisabled(item: AccordionItem): boolean {
    return this.resolvedBoolean(item.disabled);
  }

  itemIconClass(item: AccordionItem): string | undefined {
    return typeof item.iconClass === 'string' ? item.iconClass : undefined;
  }

  itemNumber(item: AccordionItem): string | undefined {
    return this.resolvedText(item.number);
  }

  itemHeaderAction(item: AccordionItem): HeaderAction | undefined {
    const headerAction = item.headerAction as Partial<HeaderAction> | undefined;
    return typeof headerAction?.label === 'string' && headerAction.action ? (headerAction as HeaderAction) : undefined;
  }

  handleHeaderAction(item: AccordionItem, index: number): void {
    // The binder turns a nested `action` into an async closure too; the declared action is on `raw`.
    const rawItem = (this.props()['items']?.raw as AccordionItem[] | undefined)?.[index];
    const action = (rawItem?.headerAction as Partial<HeaderAction> | undefined)?.action;
    const surface = this.surface();
    if (action && surface) {
      const dataContext = new DataContext(surface, this.dataContextPath());
      // Only an event carries the item context; a functionCall is forwarded unchanged.
      const withContext =
        'event' in action
          ? {
              event: { ...action.event, context: { ...(action.event.context ?? {}), itemId: this.itemId(item, index) } }
            }
          : action;
      void surface.dispatchAction(dataContext.resolveAction(withContext), this.componentId());
    }
  }

  handleExpandedChange(item: AccordionItem, index: number, expanded: boolean): void {
    // The binder resolves `action` to an async closure; the declared action object is on `raw`.
    const action = this.props()['action']?.raw as Action | undefined;
    const surface = this.surface();
    if (action && surface) {
      const dataContext = new DataContext(surface, this.dataContextPath());
      // Only an event carries the item context; a functionCall is forwarded unchanged.
      const withContext =
        'event' in action
          ? {
              event: {
                ...action.event,
                context: { ...(action.event.context ?? {}), itemId: this.itemId(item, index), expanded }
              }
            }
          : action;
      void surface.dispatchAction(dataContext.resolveAction(withContext), this.componentId());
    }
  }

  private resolvedText(value: unknown): string | undefined {
    return typeof value === 'string' ? value : undefined;
  }

  private resolvedBoolean(value: unknown): boolean {
    return typeof value === 'boolean' ? value : false;
  }

  private resolvedHeadingLevel(value: unknown): HeadingLevel {
    return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 6
      ? (value as HeadingLevel)
      : 2;
  }
}
