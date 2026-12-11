import { Component, signal, viewChild, viewChildren } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DfAccordion } from './accordion';
import { DfAccordionItemBody, DfAccordionItem, DfAccordionItemTitle } from './accordion-item';

@Component({
  template: `
    <df-accordion [animated]="false" itemHeadingLevel="3">
      <df-accordion-item
        [expanded]="expanded()"
        id="first"
        (expandedChange)="expanded.set($event); onExpandedChange($event)"
        (shown)="onShown()"
        (hidden)="onHidden()"
      >
        <ng-template dfAccordionItemTitle>First title</ng-template>
        <ng-template dfAccordionItemBody>First body</ng-template>
      </df-accordion-item>
      <df-accordion-item id="second">
        <ng-template dfAccordionItemTitle>Second title</ng-template>
        <ng-template dfAccordionItemBody>Second body</ng-template>
      </df-accordion-item>
    </df-accordion>
  `,
  imports: [DfAccordionItem, DfAccordion, DfAccordionItemBody, DfAccordionItemTitle]
})
class AccordionItemTestComponent {
  readonly accordion = viewChild.required(DfAccordion);
  readonly items = viewChildren(DfAccordionItem);
  readonly expanded = signal(false);
  onExpandedChange = vi.fn();
  onShown = vi.fn();
  onHidden = vi.fn();
}

@Component({
  template: `
    <df-accordion [animated]="false" [addon]="addon()" [subtitleType]="subtitleType()" itemHeadingLevel="2">
      <df-accordion-item
        expanded="true"
        id="addon-item"
        [subtitle]="subtitle() ?? ''"
        [iconClass]="iconClass() ?? ''"
        [number]="number() ?? ''"
      >
        <ng-template dfAccordionItemTitle>Addon title</ng-template>
        <ng-template dfAccordionItemBody>Addon body</ng-template>
      </df-accordion-item>
    </df-accordion>
  `,
  imports: [DfAccordionItem, DfAccordion, DfAccordionItemBody, DfAccordionItemTitle]
})
class AccordionItemAddonTestComponent {
  readonly addon = signal<'none' | 'icon' | 'number'>('none');
  readonly subtitleType = signal<'none' | 'inline' | 'block'>('none');
  readonly subtitle = signal<string | undefined>(undefined);
  readonly iconClass = signal<string | undefined>(undefined);
  readonly number = signal<string | undefined>(undefined);
}

@Component({
  template: `
    <df-accordion [animated]="false" itemHeadingLevel="3">
      <df-accordion-item
        [expanded]="expanded()"
        id="first"
        (expandedChange)="expanded.set($event); onExpandedChange($event)"
        (shown)="onShown()"
        (hidden)="onHidden()"
      >
        <ng-template dfAccordionItemTitle>First title</ng-template>
        <ng-template dfAccordionItemBody>First body</ng-template>
      </df-accordion-item>
    </df-accordion>
  `,
  imports: [DfAccordionItem, DfAccordion, DfAccordionItemBody, DfAccordionItemTitle]
})
class AccordionItemExpandedDefaultTestComponent {
  readonly expanded = signal(true);
  onExpandedChange = vi.fn();
  onShown = vi.fn();
  onHidden = vi.fn();
}

describe('DfAccordionItemComponent', () => {
  describe('toggle / expand / collapse', () => {
    let fixture: ComponentFixture<AccordionItemTestComponent>;
    let component: AccordionItemTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(AccordionItemTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should start collapsed by default', () => {
      const item = component.items().find((i) => i.id() === 'first')!;
      expect(item.isExpanded()).toBe(false);
    });

    it('should expand an item via expand()', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.expand();
      await fixture.whenStable();

      expect(item.isExpanded()).toBe(true);
    });

    it('should collapse an item via collapse()', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.expand();
      await fixture.whenStable();
      expect(item.isExpanded()).toBe(true);

      await item.collapse();
      await fixture.whenStable();
      expect(item.isExpanded()).toBe(false);
    });

    it('should toggle item visibility via toggle()', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.toggle();
      await fixture.whenStable();
      expect(item.isExpanded()).toBe(true);

      await item.toggle();
      await fixture.whenStable();
      expect(item.isExpanded()).toBe(false);
    });
  });

  describe('animated override argument', () => {
    let fixture: ComponentFixture<AccordionItemTestComponent>;
    let component: AccordionItemTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(AccordionItemTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should forward the animated argument to the underlying item api', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;
      const api = (item as any)._agnosWidget.api;
      const expandSpy = vi.spyOn(api, 'expand');
      const collapseSpy = vi.spyOn(api, 'collapse');
      const toggleSpy = vi.spyOn(api, 'toggle');

      await item.expand(true);
      await item.collapse(false);
      await item.toggle(true);

      expect(expandSpy).toHaveBeenCalledWith(true);
      expect(collapseSpy).toHaveBeenCalledWith(false);
      expect(toggleSpy).toHaveBeenCalledWith(true);
    });

    it('should leave the animated argument undefined when omitted', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;
      const api = (item as any)._agnosWidget.api;
      const expandSpy = vi.spyOn(api, 'expand');

      await item.expand();

      expect(expandSpy).toHaveBeenCalledWith(undefined);
    });
  });

  describe('outputs', () => {
    let fixture: ComponentFixture<AccordionItemTestComponent>;
    let component: AccordionItemTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(AccordionItemTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should emit expandedChange when expanding', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.expand();
      await fixture.whenStable();

      expect(component.onExpandedChange).toHaveBeenCalledWith(true);
    });

    it('should emit expandedChange when collapsing', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.expand();
      await fixture.whenStable();
      component.onExpandedChange.mockReset();

      await item.collapse();
      await fixture.whenStable();

      expect(component.onExpandedChange).toHaveBeenCalledWith(false);
    });

    it('should emit shown when item becomes visible', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.expand();
      await fixture.whenStable();

      expect(component.onShown).toHaveBeenCalledTimes(1);
    });

    it('should emit hidden when item is collapsed', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.expand();
      await fixture.whenStable();

      await item.collapse();
      await fixture.whenStable();

      expect(component.onHidden).toHaveBeenCalledTimes(1);
    });
  });

  describe('expanded true by default', () => {
    let fixture: ComponentFixture<AccordionItemExpandedDefaultTestComponent>;
    let component: AccordionItemExpandedDefaultTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(AccordionItemExpandedDefaultTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    // FIXME: This test is currently failing because the onShown output is emitted, while it should not.
    it.skip('should not trigger outputs', () => {
      expect(component.onExpandedChange).not.toHaveBeenCalled();
      expect(component.onShown).not.toHaveBeenCalled();
      expect(component.onHidden).not.toHaveBeenCalled();
    });

    // FIXME: This test is currently failing because the onShown output is emitted, while it should not.
    it.skip('should trigger outputs when changed after initialization', async () => {
      component.expanded.set(false);
      await fixture.whenStable();

      expect(component.onExpandedChange).not.toHaveBeenCalled();
      expect(component.onHidden).toHaveBeenCalledOnce();
      expect(component.onShown).not.toHaveBeenCalled();
    });
  });

  describe('DOM rendering', () => {
    let fixture: ComponentFixture<AccordionItemTestComponent>;
    let component: AccordionItemTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(AccordionItemTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should render the accordion item title', () => {
      const button = fixture.nativeElement.querySelector('#first .df-accordion-button') as HTMLElement;
      expect(button.textContent).toContain('First title');
    });

    it('should render the body when expanded', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.expand();
      await fixture.whenStable();

      const body = fixture.nativeElement.querySelector('#first .df-accordion-body') as HTMLElement;
      expect(body).toBeTruthy();
      expect(body.textContent).toContain('First body');
    });

    it('should remove body from DOM when collapsed (destroyOnHide default)', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.expand();
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('#first .df-accordion-body')).toBeTruthy();

      await item.collapse();
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('#first .df-accordion-collapse')).toBeNull();
    });

    it('should render heading with correct aria-level', () => {
      const heading = fixture.nativeElement.querySelector('#first .df-accordion-header') as HTMLElement;
      expect(heading.getAttribute('aria-level')).toBe('3');
    });

    it('should apply the host class', () => {
      const hostEl = fixture.nativeElement.querySelector('df-accordion-item') as HTMLElement;
      expect(hostEl.classList.contains('df-accordion-item')).toBe(true);
    });
  });

  describe('addon variants', () => {
    let fixture: ComponentFixture<AccordionItemAddonTestComponent>;
    let component: AccordionItemAddonTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(AccordionItemAddonTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should render icon addon when addon is icon and iconClass is set', async () => {
      component.addon.set('icon');
      component.iconClass.set('fa-star');
      await fixture.whenStable();

      const icon = fixture.nativeElement.querySelector('.df-accordion-icon') as HTMLElement;
      expect(icon).toBeTruthy();
      expect(icon.className).toContain('fa-star');
    });

    it('should not render icon addon when addon is icon but iconClass is not set', async () => {
      component.addon.set('icon');
      component.iconClass.set(undefined);
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-accordion-icon')).toBeNull();
    });

    it('should render number addon when addon is number and number is set', async () => {
      component.addon.set('number');
      component.number.set('1');
      await fixture.whenStable();

      const numberEl = fixture.nativeElement.querySelector('.df-accordion-number') as HTMLElement;
      expect(numberEl).toBeTruthy();
      expect(numberEl.textContent).toContain('1.');
    });

    it('should render block subtitle when subtitleType is block', async () => {
      component.subtitleType.set('block');
      component.subtitle.set('Block subtitle');
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-accordion-title-block')).toBeTruthy();
      const subtitleEl = fixture.nativeElement.querySelector('.df-accordion-subtitle-block') as HTMLElement;
      expect(subtitleEl).toBeTruthy();
      expect(subtitleEl.textContent).toContain('Block subtitle');
    });

    it('should render inline subtitle when subtitleType is inline', async () => {
      component.subtitleType.set('inline');
      component.subtitle.set('Inline subtitle');
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-accordion-title-inline')).toBeTruthy();
      const subtitleEl = fixture.nativeElement.querySelector('.df-accordion-subtitle-inline') as HTMLElement;
      expect(subtitleEl).toBeTruthy();
      expect(subtitleEl.textContent).toContain('Inline subtitle');
    });

    it('should not render subtitle elements when subtitleType is none', () => {
      expect(fixture.nativeElement.querySelector('.df-accordion-subtitle-block')).toBeNull();
      expect(fixture.nativeElement.querySelector('.df-accordion-subtitle-inline')).toBeNull();
    });
  });

  describe('disabled state', () => {
    it('should still toggle programmatically when disabled', async () => {
      @Component({
        template: `
          <df-accordion [animated]="false" itemHeadingLevel="2">
            <df-accordion-item disabled="true" id="disabled-item">
              <ng-template dfAccordionItemTitle>Disabled title</ng-template>
              <ng-template dfAccordionItemBody>Disabled body</ng-template>
            </df-accordion-item>
          </df-accordion>
        `,
        imports: [DfAccordionItem, DfAccordion, DfAccordionItemBody, DfAccordionItemTitle]
      })
      class DisabledTestComponent {
        readonly item = viewChild.required(DfAccordionItem);
      }

      const fixture = TestBed.createComponent(DisabledTestComponent);
      await fixture.whenStable();

      const item = fixture.componentInstance.item();
      expect(item.isExpanded()).toBe(false);

      await item.toggle();
      await fixture.whenStable();
      expect(item.isExpanded()).toBe(true);
    });

    it('should set aria-disabled on the button when disabled', async () => {
      @Component({
        template: `
          <df-accordion [animated]="false" itemHeadingLevel="2">
            <df-accordion-item disabled="true" id="dis">
              <ng-template dfAccordionItemTitle>T</ng-template>
              <ng-template dfAccordionItemBody>B</ng-template>
            </df-accordion-item>
          </df-accordion>
        `,
        imports: [DfAccordionItem, DfAccordion, DfAccordionItemBody, DfAccordionItemTitle]
      })
      class DisabledDomTestComponent {}

      const fixture = TestBed.createComponent(DisabledDomTestComponent);
      await fixture.whenStable();

      const button = fixture.nativeElement.querySelector('#dis .df-accordion-button') as HTMLElement;
      expect(button.getAttribute('aria-disabled')).toBe('true');
    });
  });

  describe('aria-expanded', () => {
    let fixture: ComponentFixture<AccordionItemTestComponent>;
    let component: AccordionItemTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(AccordionItemTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should set aria-expanded to false when collapsed and true when expanded', async () => {
      const button = fixture.nativeElement.querySelector('#first .df-accordion-button') as HTMLElement;
      expect(button.getAttribute('aria-expanded')).toBe('false');

      const item = component.items().find((i) => i.id() === 'first')!;
      await item.expand();
      await fixture.whenStable();

      expect(button.getAttribute('aria-expanded')).toBe('true');
    });
  });
});
