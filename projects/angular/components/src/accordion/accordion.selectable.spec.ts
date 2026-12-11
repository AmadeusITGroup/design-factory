import { Component, signal, viewChild, viewChildren } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { form, FormField } from '@angular/forms/signals';
import { beforeEach, describe, expect, it } from 'vitest';
import { DfAccordionSelectable } from './accordion.selectable';
import { DfAccordionItemBody, DfAccordionItemTitle } from './accordion-item';
import { DfAccordionItemSelectable } from './accordion-item.selectable';

@Component({
  template: `
    <df-accordion-selectable [animated]="false" id="sel" itemHeadingLevel="3" [formField]="f">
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
class FormFieldHostComponent {
  readonly model = signal('');
  readonly f = form(this.model);
  readonly accordion = viewChild.required(DfAccordionSelectable);
  readonly items = viewChildren(DfAccordionItemSelectable);
}

describe('DfAccordionSelectable signal forms', () => {
  let fixture: ComponentFixture<FormFieldHostComponent>;
  let component: FormFieldHostComponent;

  beforeEach(async () => {
    fixture = TestBed.createComponent(FormFieldHostComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('expands the item matching the initial field value', async () => {
    component.model.set('val-second');
    await fixture.whenStable();

    const second = component.items().find((i) => i.id() === 'second')!;
    expect(second.isExpanded()).toBe(true);
  });

  it('switching the field value collapses the previous and expands the new item', async () => {
    component.model.set('val-first');
    await fixture.whenStable();
    component.model.set('val-second');
    await fixture.whenStable();

    const first = component.items().find((i) => i.id() === 'first')!;
    const second = component.items().find((i) => i.id() === 'second')!;
    expect(first.isExpanded()).toBe(false);
    expect(second.isExpanded()).toBe(true);
  });

  it('does not expand any item for an unknown value', async () => {
    component.model.set('nope');
    await fixture.whenStable();

    expect(component.items().every((i) => !i.isExpanded())).toBe(true);
  });

  it('exposes a value model defaulting to empty string', () => {
    expect(component.accordion().value()).toBe('');
  });

  it('marks the field as touched when the user expands an item', async () => {
    expect(component.f().touched()).toBe(false);

    const first = component.items().find((i) => i.id() === 'first')!;
    await first.expand();
    await fixture.whenStable();

    expect(component.model()).toBe('val-first');
    expect(component.f().touched()).toBe(true);
  });

  it('does not mark the field as touched when the value is set programmatically', async () => {
    component.model.set('val-first');
    await fixture.whenStable();

    const first = component.items().find((i) => i.id() === 'first')!;
    expect(first.isExpanded()).toBe(true);
    expect(component.f().touched()).toBe(false);
  });

  it('collapses the expanded item when the value is cleared', async () => {
    component.model.set('val-first');
    await fixture.whenStable();
    const first = component.items().find((i) => i.id() === 'first')!;
    expect(first.isExpanded()).toBe(true);

    component.model.set('');
    await fixture.whenStable();

    expect(first.isExpanded()).toBe(false);
  });

  it('collapses the expanded item when the field is reset to an empty value', async () => {
    const first = component.items().find((i) => i.id() === 'first')!;
    await first.expand();
    await fixture.whenStable();
    expect(first.isExpanded()).toBe(true);

    // reset() with a value clears the model; reset() with no argument keeps the value
    // (it only clears touched/dirty), so it intentionally does not collapse.
    component.f().reset('');
    await fixture.whenStable();

    expect(first.isExpanded()).toBe(false);
    expect(component.model()).toBe('');
  });
});
