import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { DfLabel } from '@design-factory/angular/form-field';
import { describe, expect, it } from 'vitest';
import { DfRadio, DfRadioGroup } from './radio';

const getGroup = (fixture: { nativeElement: HTMLElement }): HTMLElement =>
  fixture.nativeElement.querySelector('df-radio-group')!;
const getInputs = (fixture: { nativeElement: HTMLElement }): HTMLInputElement[] =>
  Array.from(fixture.nativeElement.querySelectorAll('input.df-radio-input'));

@Component({
  template: `
    <df-radio-group [size]="size">
      <df-radio value="option1">Option 1</df-radio>
      <df-radio value="option2" id="custom-radio">Option 2</df-radio>
    </df-radio-group>
  `,
  imports: [DfRadioGroup, DfRadio]
})
class RadioHost {
  size: 'sm' | 'md' | 'lg' = 'md';
}

@Component({
  template: `
    <df-radio-group [formControl]="control">
      <df-radio value="option1">Option 1</df-radio>
      <df-radio value="option2">Option 2</df-radio>
    </df-radio-group>
  `,
  imports: [DfRadioGroup, DfRadio, ReactiveFormsModule]
})
class RadioGroupFormHost {
  control = new FormControl('option1');
}

@Component({
  template: `
    <df-radio-group [formField]="formField">
      <df-radio value="option1">Option 1</df-radio>
      <df-radio value="option2">Option 2</df-radio>
    </df-radio-group>
  `,
  imports: [DfRadioGroup, DfRadio, FormField]
})
class RadioGroupSignalFormHost {
  model = signal('');
  formField = form(this.model);
}

@Component({
  template: `
    <df-radio-group [(value)]="value">
      <df-radio value="option1">Option 1</df-radio>
      <df-radio value="option2">Option 2</df-radio>
    </df-radio-group>
  `,
  imports: [DfRadioGroup, DfRadio]
})
class RadioGroupValueHost {
  value = signal('option1');
}

@Component({
  template: `
    <df-radio-group>
      <df-radio value="option1">Option 1</df-radio>
      <df-radio value="option2">Option 2</df-radio>
    </df-radio-group>
  `,
  imports: [DfRadioGroup, DfRadio]
})
class RadioItemFocusHost {
  radio = viewChild.required(DfRadio);
}

@Component({
  template: `
    <df-radio-group #group [disabled]="disabled">
      <df-radio value="option1" [disabled]="firstDisabled()">Option 1</df-radio>
      <df-radio value="option2">Option 2</df-radio>
    </df-radio-group>
  `,
  imports: [DfRadioGroup, DfRadio]
})
class RadioGroupFocusHost {
  disabled = false;
  firstDisabled = signal(false);
  group = viewChild.required<DfRadioGroup>('group');
}

@Component({
  template: `
    <df-radio-group name="payment-method" id="payment-method-group">
      <df-radio value="card">Card</df-radio>
    </df-radio-group>
  `,
  imports: [DfRadioGroup, DfRadio]
})
class GroupAttributesHost {}

@Component({
  template: `
    <df-radio-group size="lg">
      <df-radio value="option1">Option 1</df-radio>
    </df-radio-group>
  `,
  imports: [DfRadioGroup, DfRadio]
})
class GroupSizeHost {}

@Component({
  template: `
    <df-label [for]="group">Payment method</df-label>
    <df-radio-group #group>
      <df-radio value="card">Card</df-radio>
    </df-radio-group>
  `,
  imports: [DfLabel, DfRadioGroup, DfRadio]
})
class StandaloneLabelHost {}

@Component({
  template: `
    <df-radio-group disabled>
      <df-radio value="option1">Option 1</df-radio>
      <df-radio value="option2">Option 2</df-radio>
    </df-radio-group>
  `,
  imports: [DfRadioGroup, DfRadio]
})
class DisabledGroupHost {}

@Component({
  template: `
    <df-radio-group>
      <df-radio value="option1" disabled>Option 1</df-radio>
      <df-radio value="option2">Option 2</df-radio>
    </df-radio-group>
  `,
  imports: [DfRadioGroup, DfRadio]
})
class PerItemDisabledHost {}

describe('DfRadio', () => {
  it('renders a native radio input for each item and associates its label', async () => {
    const fixture = TestBed.createComponent(RadioHost);
    await fixture.whenStable();

    const inputs = getInputs(fixture);
    expect(inputs.every((input) => input.type === 'radio')).toBe(true);
    expect((fixture.nativeElement.querySelector('df-radio:last-of-type label') as HTMLLabelElement).htmlFor).toBe(
      inputs[1].id
    );
  });

  it('moves focus to its internal input', async () => {
    const fixture = TestBed.createComponent(RadioItemFocusHost);
    await fixture.whenStable();

    fixture.componentInstance.radio().focus();

    expect(document.activeElement).toBe(getInputs(fixture)[0]);
  });
});

describe('DfRadioGroup', () => {
  describe('rendering', () => {
    it('renders a radiogroup and shares one native name across its items', async () => {
      const fixture = TestBed.createComponent(RadioGroupFormHost);
      await fixture.whenStable();

      const [first, second] = getInputs(fixture);
      expect(getGroup(fixture).getAttribute('role')).toBe('radiogroup');
      expect(first.name).toBeTruthy();
      expect(first.name).toBe(second.name);
    });

    it('forwards the group name and id', async () => {
      const fixture = TestBed.createComponent(GroupAttributesHost);
      await fixture.whenStable();

      expect(getGroup(fixture).id).toBe('payment-method-group');
      expect(getInputs(fixture)[0].name).toBe('payment-method');
    });

    it('applies the group size class', async () => {
      const fixture = TestBed.createComponent(GroupSizeHost);
      await fixture.whenStable();

      expect(getGroup(fixture).classList.contains('df-radio-group-lg')).toBe(true);
      expect(getGroup(fixture).classList.contains('df-radio-group-sm')).toBe(false);
    });

    it('associates a standalone label through a group template reference', async () => {
      const fixture = TestBed.createComponent(StandaloneLabelHost);
      await fixture.whenStable();

      const label = fixture.nativeElement.querySelector('label.df-label') as HTMLLabelElement;
      expect(label.htmlFor).toBe('');
      expect(getGroup(fixture).getAttribute('aria-labelledby')).toBe(label.id);
    });
  });

  describe('value', () => {
    it('synchronizes a FormControl value with the checked item in both directions', async () => {
      const fixture = TestBed.createComponent(RadioGroupFormHost);
      await fixture.whenStable();

      const [first, second] = getInputs(fixture);
      expect(first.checked).toBe(true);
      expect(second.checked).toBe(false);

      fixture.componentInstance.control.setValue('option2');
      await fixture.whenStable();
      expect(first.checked).toBe(false);
      expect(second.checked).toBe(true);

      second.click();
      await fixture.whenStable();
      expect(fixture.componentInstance.control.value).toBe('option2');
    });

    it('synchronizes a signal form field value with the checked item in both directions', async () => {
      const fixture = TestBed.createComponent(RadioGroupSignalFormHost);
      await fixture.whenStable();

      const [first, second] = getInputs(fixture);
      fixture.componentInstance.model.set('option1');
      await fixture.whenStable();
      expect(first.checked).toBe(true);

      second.click();
      await fixture.whenStable();
      expect(fixture.componentInstance.model()).toBe('option2');
      expect(second.checked).toBe(true);
    });

    it('synchronizes the value model with the checked item in both directions', async () => {
      const fixture = TestBed.createComponent(RadioGroupValueHost);
      await fixture.whenStable();

      const [first, second] = getInputs(fixture);
      expect(first.checked).toBe(true);

      fixture.componentInstance.value.set('option2');
      await fixture.whenStable();
      expect(second.checked).toBe(true);

      first.click();
      await fixture.whenStable();
      expect(fixture.componentInstance.value()).toBe('option1');
      expect(first.checked).toBe(true);
    });
  });

  describe('disabled state', () => {
    it('disables all items when the control is disabled', async () => {
      const fixture = TestBed.createComponent(RadioGroupFormHost);
      await fixture.whenStable();

      fixture.componentInstance.control.disable();
      await fixture.whenStable();

      expect(getInputs(fixture).every((input) => input.disabled)).toBe(true);
    });

    it('disables all items via the group input', async () => {
      const fixture = TestBed.createComponent(DisabledGroupHost);
      await fixture.whenStable();

      expect(getInputs(fixture).every((input) => input.disabled)).toBe(true);
    });

    it('only disables an item when its own disabled input is set', async () => {
      const fixture = TestBed.createComponent(PerItemDisabledHost);
      await fixture.whenStable();

      const [first, second] = getInputs(fixture);
      expect(first.disabled).toBe(true);
      expect(second.disabled).toBe(false);
    });
  });

  describe('touch', () => {
    it('marks a FormControl as touched when an item blurs', async () => {
      const fixture = TestBed.createComponent(RadioGroupFormHost);
      await fixture.whenStable();

      getInputs(fixture)[0].dispatchEvent(new Event('blur'));
      await fixture.whenStable();

      expect(fixture.componentInstance.control.touched).toBe(true);
    });

    it('marks a signal form field as touched when an item blurs', async () => {
      const fixture = TestBed.createComponent(RadioGroupSignalFormHost);
      await fixture.whenStable();

      getInputs(fixture)[0].dispatchEvent(new Event('blur'));
      await fixture.whenStable();

      expect(fixture.componentInstance.formField().touched()).toBe(true);
    });
  });

  describe('focus', () => {
    it('focuses the selected item, or the first enabled item when none is selected', async () => {
      const fixture = TestBed.createComponent(RadioGroupFocusHost);
      await fixture.whenStable();

      const inputs = getInputs(fixture);
      fixture.componentInstance.group().focus();
      expect(document.activeElement).toBe(inputs[0]);

      fixture.componentInstance.firstDisabled.set(true);
      await fixture.whenStable();
      fixture.componentInstance.group().focus();
      expect(document.activeElement).toBe(inputs[1]);
    });

    it('focuses the selected item through the signal form field', async () => {
      const fixture = TestBed.createComponent(RadioGroupSignalFormHost);
      fixture.componentInstance.model.set('option2');
      await fixture.whenStable();

      fixture.componentInstance.formField().focusBoundControl();
      expect(document.activeElement).toBe(getInputs(fixture)[1]);
    });

    it('does not focus an item when the group is disabled', async () => {
      const fixture = TestBed.createComponent(RadioGroupFocusHost);
      fixture.componentInstance.disabled = true;
      await fixture.whenStable();

      fixture.componentInstance.group().focus();
      expect(document.activeElement).not.toBe(getInputs(fixture)[0]);
    });
  });
});
