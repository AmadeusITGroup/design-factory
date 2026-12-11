import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DfAccordion } from './accordion';
import { Component, computed, viewChild, viewChildren } from '@angular/core';
import { DfAccordionItemBody, DfAccordionItem, DfAccordionItemTitle } from './accordion-item';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { injectDfAccordionConfig, provideDfAccordionConfig } from '@design-factory/angular/accordion/accordion.config';

@Component({
  template: `
    <df-accordion [animated]="false" itemHeadingLevel="3">
      <df-accordion-item expanded="true" id="one">
        <ng-template dfAccordionItemTitle>Simple</ng-template>
        <ng-template dfAccordionItemBody>Body</ng-template>
      </df-accordion-item>
      <df-accordion-item id="two">
        <ng-template dfAccordionItemTitle>Focus</ng-template>
        <ng-template dfAccordionItemBody>Body 2</ng-template>
      </df-accordion-item>
    </df-accordion>
  `,
  imports: [DfAccordionItem, DfAccordion, DfAccordionItemBody, DfAccordionItemTitle]
})
class MockComponent {
  readonly accordion = viewChild(DfAccordion);
  readonly items = viewChildren(DfAccordionItem);
}

describe('DfAccordionComponent', () => {
  it('should identify injectDfAccordionConfig when called outside an injection context', () => {
    expect(() => injectDfAccordionConfig()).toThrow(
      /NG0203: injectDfAccordionConfig\(\) can only be used within an injection context/
    );
  });

  it('should identify injectDfAccordionConfig when called within a reactive context', () => {
    const config = computed(() => injectDfAccordionConfig());

    expect(() => config()).toThrow(
      /NG0602: injectDfAccordionConfig\(\) cannot be called from within a reactive context/
    );
  });

  describe('configuration', () => {
    it('applies provideDfAccordionConfig values to accordion state', async () => {
      TestBed.configureTestingModule({
        providers: [
          provideDfAccordionConfig({
            animated: false,
            ariaToggleButtonLabel: 'attiva/disattive elemento'
          })
        ]
      });

      const fixture = TestBed.createComponent(DfAccordion);
      await fixture.whenStable();

      const accordionState = (fixture.componentInstance as any).state;
      expect(accordionState.animated()).toBe(false);
      expect(accordionState.ariaToggleButtonLabel()).toBe('attiva/disattive elemento');
    });
  });

  describe('isExpanded', () => {
    let component: MockComponent;
    let fixture: ComponentFixture<MockComponent>;

    beforeEach(async () => {
      TestBed.configureTestingModule({ imports: [MockComponent] });

      fixture = TestBed.createComponent(MockComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should return correct isExpanded value from accordion and item APIs', async () => {
      const item = component.items().find((i) => i.id() === 'one');
      const accordion = component.accordion();
      expect(item?.isExpanded()).toBe(true);
      expect(accordion?.isExpanded('one')).toBe(true);
      expect(accordion?.isExpanded('two')).toBe(false);

      accordion?.collapse('one');
      await fixture.whenStable();
      expect(item?.isExpanded()).toBe(false);
      expect(accordion?.isExpanded('one')).toBe(false);

      accordion?.expand('one');
      await fixture.whenStable();
      expect(item?.isExpanded()).toBe(true);
      expect(accordion?.isExpanded('one')).toBe(true);

      accordion?.toggle('one');
      await fixture.whenStable();
      expect(item?.isExpanded()).toBe(false);
      expect(accordion?.isExpanded('one')).toBe(false);
    });
  });

  describe('collapseAll / expandAll', () => {
    let fixture: ComponentFixture<MockComponent>;
    let component: MockComponent;

    beforeEach(async () => {
      TestBed.configureTestingModule({ imports: [MockComponent] });

      fixture = TestBed.createComponent(MockComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should collapse all expanded items via collapseAll()', async () => {
      const accordion = component.accordion()!;
      expect(accordion.isExpanded('one')).toBe(true);

      await accordion.collapseAll();
      await fixture.whenStable();

      expect(accordion.isExpanded('one')).toBe(false);
      expect(accordion.isExpanded('two')).toBe(false);
    });

    it('should expand all items via expandAll() when closeOthers is false', async () => {
      const accordion = component.accordion()!;

      await accordion.collapse('one');
      await fixture.whenStable();
      expect(accordion.isExpanded('one')).toBe(false);
      expect(accordion.isExpanded('two')).toBe(false);

      await accordion.expandAll();
      await fixture.whenStable();

      expect(accordion.isExpanded('one')).toBe(true);
      expect(accordion.isExpanded('two')).toBe(true);
    });
  });

  describe('animated override argument', () => {
    let fixture: ComponentFixture<MockComponent>;
    let component: MockComponent;

    beforeEach(async () => {
      TestBed.configureTestingModule({ imports: [MockComponent] });

      fixture = TestBed.createComponent(MockComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should forward the animated argument to the underlying api', async () => {
      const accordion = component.accordion()!;
      const api = (accordion as any)._agnosWidget.api;
      const expandSpy = vi.spyOn(api, 'expand');
      const collapseSpy = vi.spyOn(api, 'collapse');
      const toggleSpy = vi.spyOn(api, 'toggle');
      const expandAllSpy = vi.spyOn(api, 'expandAll');
      const collapseAllSpy = vi.spyOn(api, 'collapseAll');

      await accordion.expand('one', true);
      await accordion.collapse('one', false);
      await accordion.toggle('one', true);
      await accordion.expandAll(false);
      await accordion.collapseAll(true);

      expect(expandSpy).toHaveBeenCalledWith('one', true);
      expect(collapseSpy).toHaveBeenCalledWith('one', false);
      expect(toggleSpy).toHaveBeenCalledWith('one', true);
      expect(expandAllSpy).toHaveBeenCalledWith(false);
      expect(collapseAllSpy).toHaveBeenCalledWith(true);
    });

    it('should leave the animated argument undefined when omitted', async () => {
      const accordion = component.accordion()!;
      const api = (accordion as any)._agnosWidget.api;
      const expandSpy = vi.spyOn(api, 'expand');

      await accordion.expand('one');

      expect(expandSpy).toHaveBeenCalledWith('one', undefined);
    });
  });

  describe('container outputs', () => {
    it('should emit itemShown and itemHidden with the item id', async () => {
      @Component({
        template: `
          <df-accordion
            [animated]="false"
            itemHeadingLevel="2"
            (itemShown)="onItemShown($event)"
            (itemHidden)="onItemHidden($event)"
          >
            <df-accordion-item id="a">
              <ng-template dfAccordionItemTitle>A</ng-template>
              <ng-template dfAccordionItemBody>Body A</ng-template>
            </df-accordion-item>
            <df-accordion-item id="b">
              <ng-template dfAccordionItemTitle>B</ng-template>
              <ng-template dfAccordionItemBody>Body B</ng-template>
            </df-accordion-item>
          </df-accordion>
        `,
        imports: [DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle]
      })
      class OutputTestComponent {
        readonly accordion = viewChild.required(DfAccordion);
        onItemShown = vi.fn();
        onItemHidden = vi.fn();
      }

      const fixture = TestBed.createComponent(OutputTestComponent);
      const comp = fixture.componentInstance;
      await fixture.whenStable();

      await comp.accordion().expand('a');
      await fixture.whenStable();
      expect(comp.onItemShown).toHaveBeenCalledWith('a');

      await comp.accordion().collapse('a');
      await fixture.whenStable();
      expect(comp.onItemHidden).toHaveBeenCalledWith('a');
    });
  });
});
