import { Component, input, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { describe, expect, it } from 'vitest';
import { DfInput, DfNumberInput } from './input';

@Component({
  selector: 'app-plain-input',
  template: `<input dfInput />`,
  imports: [DfInput]
})
class PlainInputComponent {}

@Component({
  selector: 'app-custom-id-input',
  template: `<input dfInput id="custom-id" />`,
  imports: [DfInput]
})
class CustomIdInputComponent {}

@Component({
  selector: 'app-reactive-input',
  template: `<input dfInput [formControl]="control" />`,
  imports: [DfInput, ReactiveFormsModule]
})
class ReactiveInputComponent {
  control = new FormControl('', Validators.required);
}

@Component({
  selector: 'app-ngmodel-input',
  template: `<input dfInput [(ngModel)]="value" required />`,
  imports: [DfInput, FormsModule]
})
class NgModelInputComponent {
  value = '';
}

@Component({
  selector: 'app-valid-input',
  template: `<input dfInput [formControl]="control" />`,
  imports: [DfInput, ReactiveFormsModule]
})
class ValidInputComponent {
  control = new FormControl('valid');
}

@Component({
  selector: 'app-number-input',
  template: `<input dfNumberInput [formField]="form.amount" [type]="type()" [inputmode]="inputmode()" />`,
  imports: [DfNumberInput, FormField]
})
class NumberInputComponent {
  private readonly model = signal({ amount: null as number | null });
  readonly form = form(this.model);
  readonly type = input<'number' | 'text'>('text');
  readonly inputmode = input<'numeric' | 'decimal'>('decimal');
}

describe('DfInput', () => {
  it('has the df-input host class', async () => {
    const fixture = TestBed.createComponent(PlainInputComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.classList.contains('df-input')).toBe(true);
  });

  it('has a generated id by default', async () => {
    const fixture = TestBed.createComponent(PlainInputComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('id')).toMatch(/^dfId-\d+$/);
  });

  it('uses a custom id when provided', async () => {
    const fixture = TestBed.createComponent(CustomIdInputComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('id')).toBe('custom-id');
  });

  it('does not set aria-describedby when describedByIds is empty', async () => {
    const fixture = TestBed.createComponent(PlainInputComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('aria-describedby')).toBeNull();
  });

  it('does not set aria-invalid when there is no form control', async () => {
    const fixture = TestBed.createComponent(PlainInputComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('aria-invalid')).toBeNull();
  });

  it('does not have df-input-invalid class when there is no form control', async () => {
    const fixture = TestBed.createComponent(PlainInputComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.classList.contains('df-input-invalid')).toBe(false);
  });

  describe('with reactive form control', () => {
    it('does not apply invalid state when control is untouched', async () => {
      const fixture = TestBed.createComponent(ReactiveInputComponent);
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      expect(input.classList.contains('df-input-invalid')).toBe(false);
      expect(input.getAttribute('aria-invalid')).toBeNull();
    });

    it('applies invalid state when control is invalid and touched', async () => {
      const fixture = TestBed.createComponent(ReactiveInputComponent);
      const control = fixture.componentInstance.control;
      control.markAsTouched();
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      expect(input.classList.contains('df-input-invalid')).toBe(true);
      expect(input.getAttribute('aria-invalid')).toBe('true');
    });

    it('removes invalid state when control becomes valid', async () => {
      const fixture = TestBed.createComponent(ReactiveInputComponent);
      const control = fixture.componentInstance.control;
      control.markAsTouched();
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      expect(input.classList.contains('df-input-invalid')).toBe(true);

      control.setValue('filled');
      await fixture.whenStable();
      expect(input.classList.contains('df-input-invalid')).toBe(false);
      expect(input.getAttribute('aria-invalid')).toBeNull();
    });

    it('sets aria-required from the required validator', async () => {
      const fixture = TestBed.createComponent(ReactiveInputComponent);
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      expect(input.getAttribute('aria-required')).toBe('true');
    });

    it('does not set aria-required when no required validator', async () => {
      const fixture = TestBed.createComponent(ValidInputComponent);
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      expect(input.getAttribute('aria-required')).toBeNull();
    });
  });

  describe('with ngModel', () => {
    it('sets aria-required when required attribute is present', async () => {
      const fixture = TestBed.createComponent(NgModelInputComponent);
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      expect(input.getAttribute('aria-required')).toBe('true');
    });

    it('applies invalid state when ngModel control is invalid and touched', async () => {
      const fixture = TestBed.createComponent(NgModelInputComponent);
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      input.dispatchEvent(new Event('blur'));
      await fixture.whenStable();

      expect(input.classList.contains('df-input-invalid')).toBe(true);
      expect(input.getAttribute('aria-invalid')).toBe('true');
    });

    it('removes invalid state when ngModel value becomes valid', async () => {
      const fixture = TestBed.createComponent(NgModelInputComponent);
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      input.dispatchEvent(new Event('blur'));
      await fixture.whenStable();
      expect(input.classList.contains('df-input-invalid')).toBe(true);

      input.value = 'hello';
      input.dispatchEvent(new Event('input'));
      await fixture.whenStable();
      expect(input.classList.contains('df-input-invalid')).toBe(false);
      expect(input.getAttribute('aria-invalid')).toBeNull();
    });
  });
});

describe('DfNumberInput', () => {
  it('uses text type and decimal inputmode by default', async () => {
    const fixture = TestBed.createComponent(NumberInputComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.type).toBe('text');
    expect(input.inputMode).toBe('decimal');
  });

  it('supports number type and numeric inputmode', async () => {
    const fixture = TestBed.createComponent(NumberInputComponent);
    fixture.componentRef.setInput('type', 'number');
    fixture.componentRef.setInput('inputmode', 'numeric');
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.type).toBe('number');
    expect(input.inputMode).toBe('numeric');
  });

  it('parses the input value as a number', async () => {
    const fixture = TestBed.createComponent(NumberInputComponent);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = '12.5';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(fixture.componentInstance.form.amount().value()).toBe(12.5);
    expect(fixture.componentInstance.form.amount().valid()).toBe(true);
  });

  it('maps an empty input value to null', async () => {
    const fixture = TestBed.createComponent(NumberInputComponent);
    const field = fixture.componentInstance.form.amount;
    field().value.set(12.5);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = '';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(field().value()).toBeNull();
  });

  it('adds a parse error without replacing the last valid value', async () => {
    const fixture = TestBed.createComponent(NumberInputComponent);
    const field = fixture.componentInstance.form.amount;
    field().value.set(12.5);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = 'not a number';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(field().value()).toBe(12.5);
    expect(field().errors()).toMatchObject([{ kind: 'parse' }]);
  });
});
