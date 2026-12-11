import { Component, signal, viewChildren } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { form, FormField } from '@angular/forms/signals';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DfAccordionSelectable } from './accordion.selectable';
import { DfAccordionItemBody, DfAccordionItemTitle } from './accordion-item';
import { DfAccordionItemSelectable, DfAccordionItemSelectableSubsection } from './accordion-item.selectable';

@Component({
  template: `
    <df-accordion-selectable [animated]="false" id="sel" itemHeadingLevel="3" [disabled]="groupDisabled()">
      <df-accordion-item-selectable
        [expanded]="expanded()"
        [disabled]="firstDisabled()"
        id="first"
        value="val-first"
        (expandedChange)="expanded.set($event); onExpandedChange($event)"
        (shown)="onShown()"
        (hidden)="onHidden()"
      >
        <ng-template dfAccordionItemTitle>First title</ng-template>
        <ng-template dfAccordionItemBody>First body</ng-template>
      </df-accordion-item-selectable>
      <df-accordion-item-selectable id="second" value="val-second">
        <ng-template dfAccordionItemTitle>Second title</ng-template>
        <ng-template dfAccordionItemBody>Second body</ng-template>
      </df-accordion-item-selectable>
    </df-accordion-selectable>
  `,
  imports: [DfAccordionSelectable, DfAccordionItemSelectable, DfAccordionItemBody, DfAccordionItemTitle]
})
class SelectableItemTestComponent {
  readonly items = viewChildren(DfAccordionItemSelectable);
  readonly expanded = signal(false);
  readonly firstDisabled = signal(false);
  readonly groupDisabled = signal(false);
  onExpandedChange = vi.fn();
  onShown = vi.fn();
  onHidden = vi.fn();
}

@Component({
  template: `
    <df-accordion-selectable
      [animated]="false"
      id="addon-sel"
      [addon]="addon()"
      [subtitleType]="subtitleType()"
      itemHeadingLevel="2"
    >
      <df-accordion-item-selectable
        expanded="true"
        id="addon-item"
        value="addon-val"
        [subtitle]="subtitle() ?? ''"
        [iconClass]="iconClass() ?? ''"
        [number]="number() ?? ''"
      >
        <ng-template dfAccordionItemTitle>Addon title</ng-template>
        <ng-template dfAccordionItemBody>Addon body</ng-template>
      </df-accordion-item-selectable>
    </df-accordion-selectable>
  `,
  imports: [DfAccordionSelectable, DfAccordionItemSelectable, DfAccordionItemBody, DfAccordionItemTitle]
})
class SelectableItemAddonTestComponent {
  readonly addon = signal<'none' | 'icon' | 'number'>('none');
  readonly subtitleType = signal<'none' | 'inline' | 'block'>('none');
  readonly subtitle = signal<string | undefined>(undefined);
  readonly iconClass = signal<string | undefined>(undefined);
  readonly number = signal<string | undefined>(undefined);
}

describe('DfAccordionItemSelectable', () => {
  describe('expand (selectable items cannot collapse)', () => {
    let fixture: ComponentFixture<SelectableItemTestComponent>;
    let component: SelectableItemTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(SelectableItemTestComponent);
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

    it('should collapse via item collapse() — item API is not guarded', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;
      await item.expand();
      await fixture.whenStable();
      expect(item.isExpanded()).toBe(true);
      await item.collapse();
      await fixture.whenStable();
      expect(item.isExpanded()).toBe(false);
    });

    it('should toggle via item toggle() — item API is not guarded', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;
      await item.toggle();
      await fixture.whenStable();
      expect(item.isExpanded()).toBe(true);
      await item.toggle();
      await fixture.whenStable();
      expect(item.isExpanded()).toBe(false);
    });

    it('should enforce closeOthers — expanding second collapses first', async () => {
      const first = component.items().find((i) => i.id() === 'first')!;
      const second = component.items().find((i) => i.id() === 'second')!;
      await first.expand();
      await fixture.whenStable();
      expect(first.isExpanded()).toBe(true);
      expect(second.isExpanded()).toBe(false);
      await second.expand();
      await fixture.whenStable();
      expect(second.isExpanded()).toBe(true);
      expect(first.isExpanded()).toBe(false);
    });
  });

  describe('outputs', () => {
    let fixture: ComponentFixture<SelectableItemTestComponent>;
    let component: SelectableItemTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(SelectableItemTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should emit expandedChange when expanding', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;
      await item.expand();
      await fixture.whenStable();
      expect(component.onExpandedChange).toHaveBeenCalledWith(true);
    });

    it('should emit shown when item becomes visible', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;
      await item.expand();
      await fixture.whenStable();
      expect(component.onShown).toHaveBeenCalledTimes(1);
    });

    it('should emit hidden when item is collapsed by another expanding', async () => {
      const first = component.items().find((i) => i.id() === 'first')!;
      const second = component.items().find((i) => i.id() === 'second')!;
      await first.expand();
      await fixture.whenStable();
      component.onHidden.mockReset();
      await second.expand();
      await fixture.whenStable();
      expect(component.onHidden).toHaveBeenCalledTimes(1);
    });
  });

  describe('DOM rendering', () => {
    let fixture: ComponentFixture<SelectableItemTestComponent>;
    let component: SelectableItemTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(SelectableItemTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should render a radio input in the header', () => {
      const radio = fixture.nativeElement.querySelector('#first input[type="radio"]') as HTMLInputElement;
      expect(radio).toBeTruthy();
    });

    it('should set the radio name from the accordion id', () => {
      const radio = fixture.nativeElement.querySelector('#first input[type="radio"]') as HTMLInputElement;
      expect(radio.name).toBe('sel-radio');
    });

    it('should set the radio value from the item value input', () => {
      const radio = fixture.nativeElement.querySelector('#first input[type="radio"]') as HTMLInputElement;
      expect(radio.value).toBe('val-first');
    });

    it('should check the radio when the item is expanded', async () => {
      const item = component.items().find((i) => i.id() === 'first')!;
      await item.expand();
      await fixture.whenStable();
      const radio = fixture.nativeElement.querySelector('#first input[type="radio"]') as HTMLInputElement;
      expect(radio.checked).toBe(true);
    });

    it('should use a label element instead of a button for the header', () => {
      const label = fixture.nativeElement.querySelector('#first label.df-accordion-button') as HTMLElement;
      expect(label).toBeTruthy();
      expect(label.tagName).toBe('LABEL');
    });

    it('should render the title text', () => {
      const label = fixture.nativeElement.querySelector('#first .df-accordion-button') as HTMLElement;
      expect(label.textContent).toContain('First title');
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
      const first = component.items().find((i) => i.id() === 'first')!;
      const second = component.items().find((i) => i.id() === 'second')!;
      await first.expand();
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('#first .df-accordion-body')).toBeTruthy();
      await second.expand();
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('#first .df-accordion-collapse')).toBeNull();
    });

    it('should render heading with correct aria-level', () => {
      const heading = fixture.nativeElement.querySelector('#first .df-accordion-header') as HTMLElement;
      expect(heading.getAttribute('aria-level')).toBe('3');
    });

    it('should apply the host class', () => {
      const hostEl = fixture.nativeElement.querySelector('df-accordion-item-selectable') as HTMLElement;
      expect(hostEl.classList.contains('df-accordion-item')).toBe(true);
    });
  });

  describe('subsection content projection', () => {
    it('should render subsection content when provided', async () => {
      @Component({
        template: `
          <df-accordion-selectable [animated]="false" id="sub" itemHeadingLevel="2">
            <df-accordion-item-selectable id="sub-item" value="sv">
              <ng-template dfAccordionItemTitle>Title</ng-template>
              <ng-template dfAccordionItemSelectableSubsection>
                <span class="custom-subsection">Extra</span>
              </ng-template>
              <ng-template dfAccordionItemBody>Body</ng-template>
            </df-accordion-item-selectable>
          </df-accordion-selectable>
        `,
        imports: [
          DfAccordionSelectable,
          DfAccordionItemSelectable,
          DfAccordionItemBody,
          DfAccordionItemTitle,
          DfAccordionItemSelectableSubsection
        ]
      })
      class SubsectionTestComponent {}

      const fixture = TestBed.createComponent(SubsectionTestComponent);
      await fixture.whenStable();

      const el = fixture.nativeElement.querySelector('.custom-subsection') as HTMLElement;
      expect(el).toBeTruthy();
      expect(el.textContent).toContain('Extra');
    });
  });

  describe('addon variants', () => {
    let fixture: ComponentFixture<SelectableItemAddonTestComponent>;
    let component: SelectableItemAddonTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(SelectableItemAddonTestComponent);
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

  describe('per-item disabled input', () => {
    let fixture: ComponentFixture<SelectableItemTestComponent>;
    let component: SelectableItemTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(SelectableItemTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should disable only the targeted item radio', async () => {
      component.firstDisabled.set(true);
      await fixture.whenStable();

      const firstRadio = fixture.nativeElement.querySelector('#first input[type="radio"]') as HTMLInputElement;
      const secondRadio = fixture.nativeElement.querySelector('#second input[type="radio"]') as HTMLInputElement;
      expect(firstRadio.disabled).toBe(true);
      expect(secondRadio.disabled).toBe(false);
    });

    it('should apply df-disabled class on the disabled item label', async () => {
      component.firstDisabled.set(true);
      await fixture.whenStable();
      const label = fixture.nativeElement.querySelector('#first label.df-accordion-button') as HTMLElement;
      expect(label.classList.contains('df-disabled')).toBe(true);
    });

    it('should not expand a disabled item when its label is clicked', async () => {
      component.firstDisabled.set(true);
      await fixture.whenStable();

      const label = fixture.nativeElement.querySelector('#first label.df-accordion-button') as HTMLElement;
      label.click();
      await fixture.whenStable();

      const first = component.items().find((i) => i.id() === 'first')!;
      expect(first.isExpanded()).toBe(false);
    });
  });

  describe('group disabled (from container)', () => {
    let fixture: ComponentFixture<SelectableItemTestComponent>;
    let component: SelectableItemTestComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(SelectableItemTestComponent);
      component = fixture.componentInstance;
      await fixture.whenStable();
    });

    it('should disable all item radios when the container is disabled', async () => {
      component.groupDisabled.set(true);
      await fixture.whenStable();

      const radios = fixture.nativeElement.querySelectorAll('input[type="radio"]') as NodeListOf<HTMLInputElement>;
      radios.forEach((radio) => expect(radio.disabled).toBe(true));
    });

    it('should re-enable all item radios when the container is enabled', async () => {
      component.groupDisabled.set(true);
      await fixture.whenStable();
      component.groupDisabled.set(false);
      await fixture.whenStable();

      const radios = fixture.nativeElement.querySelectorAll('input[type="radio"]') as NodeListOf<HTMLInputElement>;
      radios.forEach((radio) => expect(radio.disabled).toBe(false));
    });
  });

  describe('up-sync to the bound field', () => {
    @Component({
      template: `
        <df-accordion-selectable [animated]="false" id="up-sel" itemHeadingLevel="3" [formField]="f">
          <df-accordion-item-selectable id="first" value="val-first">
            <ng-template dfAccordionItemTitle>First</ng-template>
            <ng-template dfAccordionItemBody>First body</ng-template>
          </df-accordion-item-selectable>
          <df-accordion-item-selectable id="second" value="val-second">
            <ng-template dfAccordionItemTitle>Second</ng-template>
            <ng-template dfAccordionItemBody>Second body</ng-template>
          </df-accordion-item-selectable>
        </df-accordion-selectable>
      `,
      imports: [DfAccordionSelectable, DfAccordionItemSelectable, DfAccordionItemBody, DfAccordionItemTitle, FormField]
    })
    class UpSyncHostComponent {
      readonly model = signal('');
      readonly f = form(this.model);
      readonly items = viewChildren(DfAccordionItemSelectable);
    }

    it('updates the field value when an item is expanded by the user', async () => {
      const fixture = TestBed.createComponent(UpSyncHostComponent);
      await fixture.whenStable();

      const first = fixture.componentInstance.items().find((i) => i.id() === 'first')!;
      await first.expand();
      await fixture.whenStable();

      expect(fixture.componentInstance.model()).toBe('val-first');
    });
  });
});
