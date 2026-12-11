import { Component, signal, viewChild, viewChildren } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DfAccordion } from './accordion';
import { DfAccordionItemBody, DfAccordionItemTitle } from './accordion-item';
import { DfAccordionItemInteractive, DfAccordionItemInteractiveSection } from './accordion-item.interactive';
import { provideDfAccordionConfig } from './accordion.config';

@Component({
  template: `
    <df-accordion [animated]="false" itemHeadingLevel="3">
      <df-accordion-item-interactive
        [expanded]="expanded()"
        id="first"
        (expandedChange)="expanded.set($event); onExpandedChange($event)"
        (shown)="onShown()"
        (hidden)="onHidden()"
      >
        <ng-template dfAccordionItemTitle>First title</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <button class="custom-action">Action</button>
        </ng-template>
        <ng-template dfAccordionItemBody>First body</ng-template>
      </df-accordion-item-interactive>
      <df-accordion-item-interactive id="second">
        <ng-template dfAccordionItemTitle>Second title</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <span class="custom-badge">Badge</span>
        </ng-template>
        <ng-template dfAccordionItemBody>Second body</ng-template>
      </df-accordion-item-interactive>
    </df-accordion>
  `,
  imports: [
    DfAccordionItemInteractive,
    DfAccordion,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfAccordionItemInteractiveSection
  ]
})
class InteractiveTestComponent {
  readonly accordion = viewChild.required(DfAccordion);
  readonly items = viewChildren(DfAccordionItemInteractive);
  readonly expanded = signal(false);
  onExpandedChange = vi.fn();
  onShown = vi.fn();
  onHidden = vi.fn();
}

@Component({
  template: `
    <df-accordion
      [animated]="false"
      [addon]="addon()"
      [subtitleType]="subtitleType()"
      [arrowPosition]="arrowPosition()"
      itemHeadingLevel="4"
    >
      <df-accordion-item-interactive
        expanded="true"
        id="addon-item"
        [subtitle]="subtitle() ?? ''"
        [iconClass]="iconClass() ?? ''"
        [number]="number() ?? ''"
      >
        <ng-template dfAccordionItemTitle>Addon title</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <span class="interactive-el">Interactive</span>
        </ng-template>
        <ng-template dfAccordionItemBody>Addon body</ng-template>
      </df-accordion-item-interactive>
    </df-accordion>
  `,
  imports: [
    DfAccordionItemInteractive,
    DfAccordion,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfAccordionItemInteractiveSection
  ]
})
class InteractiveAddonTestComponent {
  readonly addon = signal<'none' | 'icon' | 'number'>('none');
  readonly subtitleType = signal<'none' | 'inline' | 'block'>('none');
  readonly arrowPosition = signal<'start' | 'end'>('end');
  readonly subtitle = signal<string | undefined>(undefined);
  readonly iconClass = signal<string | undefined>(undefined);
  readonly number = signal<string | undefined>(undefined);
}

@Component({
  template: `
    <df-accordion [animated]="false" itemHeadingLevel="2">
      <df-accordion-item-interactive [disabled]="disabled()" id="disabled-item">
        <ng-template dfAccordionItemTitle>Disabled title</ng-template>
        <ng-template dfAccordionItemInteractiveSection>
          <button class="header-action">Click</button>
        </ng-template>
        <ng-template dfAccordionItemBody>Disabled body</ng-template>
      </df-accordion-item-interactive>
    </df-accordion>
  `,
  imports: [
    DfAccordionItemInteractive,
    DfAccordion,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfAccordionItemInteractiveSection
  ]
})
class InteractiveDisabledTestComponent {
  readonly item = viewChild.required(DfAccordionItemInteractive);
  readonly accordion = viewChild(DfAccordion);
  readonly disabled = signal(false);
}

describe('DfAccordionItemInteractiveComponent', () => {
  describe('toggle / expand / collapse', () => {
    let fixture: ComponentFixture<InteractiveTestComponent>;
    let component: InteractiveTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(InteractiveTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should start collapsed by default', () => {
      expect(component.accordion().isExpanded('first')).toBe(false);
    });

    it('should expand an item via expand()', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.expand();
      await fixture.whenStable();

      expect(component.accordion().isExpanded('first')).toBe(true);
    });

    it('should collapse an item via collapse()', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.expand();
      await fixture.whenStable();
      expect(component.accordion().isExpanded('first')).toBe(true);

      await item.collapse();
      await fixture.whenStable();
      expect(component.accordion().isExpanded('first')).toBe(false);
    });

    it('should toggle item visibility via toggle()', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;

      await item.toggle();
      await fixture.whenStable();
      expect(component.accordion().isExpanded('first')).toBe(true);

      await item.toggle();
      await fixture.whenStable();
      expect(component.accordion().isExpanded('first')).toBe(false);
    });
  });

  describe('outputs', () => {
    let fixture: ComponentFixture<InteractiveTestComponent>;
    let component: InteractiveTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(InteractiveTestComponent);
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

  describe('DOM rendering', () => {
    let fixture: ComponentFixture<InteractiveTestComponent>;
    let component: InteractiveTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(InteractiveTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should render the interactive header', () => {
      const header = fixture.nativeElement.querySelector('#first .df-accordion-interactive-header') as HTMLElement;
      expect(header).toBeTruthy();
    });

    it('should render the title text', () => {
      const inner = fixture.nativeElement.querySelector('#first .df-accordion-interactive-inner') as HTMLElement;
      expect(inner.textContent).toContain('First title');
    });

    it('should render the interactive section content', () => {
      const action = fixture.nativeElement.querySelector('#first .custom-action') as HTMLElement;
      expect(action).toBeTruthy();
      expect(action.textContent).toContain('Action');
    });

    it('should render a separate toggle button', () => {
      const toggleBtn = fixture.nativeElement.querySelector('#first .df-accordion-toggle') as HTMLButtonElement;
      expect(toggleBtn).toBeTruthy();
      expect(toggleBtn.tagName).toBe('BUTTON');
      expect(toggleBtn.type).toBe('button');
    });

    it('should render body when expanded', async () => {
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

    it('should apply the host class', () => {
      const hostEl = fixture.nativeElement.querySelector('df-accordion-item-interactive') as HTMLElement;
      expect(hostEl.classList.contains('df-accordion-item')).toBe(true);
    });

    it('should render heading with correct aria-level', () => {
      const heading = fixture.nativeElement.querySelector(
        '#first .df-accordion-interactive-inner [role="heading"]'
      ) as HTMLElement;
      expect(heading).toBeTruthy();
      expect(heading.getAttribute('aria-level')).toBe('3');
    });
  });

  describe('toggle button and arrow position', () => {
    let fixture: ComponentFixture<InteractiveAddonTestComponent>;
    let component: InteractiveAddonTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(InteractiveAddonTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should render toggle button with right class when arrowPosition is end', () => {
      const toggleBtn = fixture.nativeElement.querySelector('.df-accordion-toggle') as HTMLElement;
      expect(toggleBtn).toBeTruthy();
      expect(toggleBtn.className).toContain('df-accordion-toggle-right');
    });

    it('should render toggle button with left class when arrowPosition is start', async () => {
      component.arrowPosition.set('start');
      await fixture.whenStable();

      const toggleBtn = fixture.nativeElement.querySelector('.df-accordion-toggle') as HTMLElement;
      expect(toggleBtn).toBeTruthy();
      expect(toggleBtn.className).toContain('df-accordion-toggle-left');
    });

    it('should set ariaToggleButtonLabel from config on the toggle button', async () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [InteractiveAddonTestComponent],
        providers: [provideDfAccordionConfig({ ariaToggleButtonLabel: 'Espandi/Comprimi' })]
      });

      const localFixture = TestBed.createComponent(InteractiveAddonTestComponent);
      await localFixture.whenStable();

      const toggleBtn = localFixture.nativeElement.querySelector('.df-accordion-toggle') as HTMLElement;
      expect(toggleBtn.getAttribute('aria-label')).toBe('Espandi/Comprimi');
    });
  });

  describe('disabled state', () => {
    let fixture: ComponentFixture<InteractiveDisabledTestComponent>;
    let component: InteractiveDisabledTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(InteractiveDisabledTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should not add disabled class when not disabled', () => {
      const header = fixture.nativeElement.querySelector('.df-accordion-interactive-header') as HTMLElement;
      expect(header.classList.contains('df-disabled')).toBe(false);
      expect(header.getAttribute('aria-disabled')).toBeNull();
    });

    it('should add disabled class and aria-disabled when disabled', async () => {
      component.disabled.set(true);
      await fixture.whenStable();

      const header = fixture.nativeElement.querySelector('.df-accordion-interactive-header') as HTMLElement;
      expect(header.classList.contains('df-disabled')).toBe(true);
      expect(header.getAttribute('aria-disabled')).toBe('true');
    });

    it('should disable the toggle button when disabled', async () => {
      component.disabled.set(true);
      await fixture.whenStable();

      const toggleBtn = fixture.nativeElement.querySelector('.df-accordion-toggle') as HTMLButtonElement;
      expect(toggleBtn.disabled).toBe(true);
    });

    it('should still toggle programmatically when disabled', async () => {
      component.disabled.set(true);
      await fixture.whenStable();

      const item = component.item();
      expect(component.accordion()?.isExpanded('disabled-item') ?? false).toBe(false);

      await item.toggle();
      await fixture.whenStable();
      expect(component.accordion()?.isExpanded('disabled-item') ?? false).toBe(true);
    });
  });

  describe('addon variants', () => {
    let fixture: ComponentFixture<InteractiveAddonTestComponent>;
    let component: InteractiveAddonTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(InteractiveAddonTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should render icon addon when addon is icon and iconClass is set', async () => {
      component.addon.set('icon');
      component.iconClass.set('fa-check');
      await fixture.whenStable();

      const icon = fixture.nativeElement.querySelector('.df-accordion-icon') as HTMLElement;
      expect(icon).toBeTruthy();
      expect(icon.className).toContain('fa-check');
    });

    it('should not render icon addon when addon is icon but iconClass is not set', async () => {
      component.addon.set('icon');
      component.iconClass.set(undefined);
      await fixture.whenStable();

      expect(fixture.nativeElement.querySelector('.df-accordion-icon')).toBeNull();
    });

    it('should render number addon when addon is number and number is set', async () => {
      component.addon.set('number');
      component.number.set('2');
      await fixture.whenStable();

      const numberEl = fixture.nativeElement.querySelector('.df-accordion-number') as HTMLElement;
      expect(numberEl).toBeTruthy();
      expect(numberEl.textContent).toContain('2.');
    });

    it('should render block subtitle when subtitleType is block', async () => {
      component.subtitleType.set('block');
      component.subtitle.set('Block subtitle');
      await fixture.whenStable();

      const subtitleEl = fixture.nativeElement.querySelector('.df-accordion-subtitle-block') as HTMLElement;
      expect(subtitleEl).toBeTruthy();
      expect(subtitleEl.textContent).toContain('Block subtitle');
    });

    it('should render heading with aria-level on the title element', () => {
      const heading = fixture.nativeElement.querySelector(
        '.df-accordion-interactive-inner [role="heading"]'
      ) as HTMLElement;
      expect(heading).toBeTruthy();
      expect(heading.getAttribute('aria-level')).toBe('4');
    });

    it('should render the interactive section content', () => {
      const el = fixture.nativeElement.querySelector('.interactive-el') as HTMLElement;
      expect(el).toBeTruthy();
      expect(el.textContent).toContain('Interactive');
    });
  });
});
